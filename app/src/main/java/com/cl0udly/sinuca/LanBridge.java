package com.cl0udly.sinuca;

import android.os.Handler;
import android.os.Looper;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Enumeration;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** TCP line-JSON bridge for offline LAN play, exposed to JS as AndroidLan. */
public final class LanBridge {
    public static final int PORT = 40777;
    private static final int MAX_LINE = 1 << 16;
    private static final int CONNECT_TIMEOUT_MS = 5000;

    private final WebView web;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final ExecutorService pool = Executors.newCachedThreadPool(r -> daemon(r, "sinuca-lan"));
    private final ExecutorService writer = Executors.newSingleThreadExecutor(r -> daemon(r, "sinuca-lan-tx"));
    private final Object lock = new Object();
    private final Object txLock = new Object();
    private ServerSocket server;
    private Socket socket;
    private int gen = 0;

    public LanBridge(WebView web) {
        this.web = web;
    }

    private static Thread daemon(Runnable r, String name) {
        Thread t = new Thread(r, name);
        t.setDaemon(true);
        return t;
    }

    private boolean isCurrent(int g) {
        synchronized (lock) { return g == gen; }
    }

    @JavascriptInterface public void host() {
        final int myGen = reset();
        try {
            pool.execute(() -> runHost(myGen));
        } catch (RejectedExecutionException e) { /* shutting down */ }
    }

    private void runHost(int myGen) {
        ServerSocket ss = null;
        try {
            ss = new ServerSocket();
            ss.setReuseAddress(true);
            ss.bind(new InetSocketAddress(PORT), 1);
            synchronized (lock) {
                if (myGen != gen) { closeQuiet(ss); return; }
                server = ss;
            }
            emit("hosting", hostingJson());
            Socket s = ss.accept();
            synchronized (lock) {
                if (myGen != gen) { closeQuiet(s); return; }
                socket = s;
            }
            s.setTcpNoDelay(true);
            s.setKeepAlive(true);
            emit("connected", "{}");
            readLoop(s, myGen);
        } catch (IOException e) {
            if (isCurrent(myGen)) emit("error", errJson("Não foi possível abrir a sala: " + message(e)));
        } finally {
            closeQuiet(ss);
        }
    }

    @JavascriptInterface public void join(String ip, String portStr) {
        final int myGen = reset();
        final String host = ip == null ? "" : ip.trim();
        int p = PORT;
        try { p = Integer.parseInt(portStr == null ? "" : portStr.trim()); } catch (NumberFormatException ignored) { /* keep default */ }
        final int port = (p > 0 && p < 65536) ? p : PORT;
        try {
            pool.execute(() -> runJoin(host, port, myGen));
        } catch (RejectedExecutionException e) { /* shutting down */ }
    }

    private void runJoin(String host, int port, int myGen) {
        try {
            Socket s = new Socket();
            s.setTcpNoDelay(true);
            s.connect(new InetSocketAddress(host, port), CONNECT_TIMEOUT_MS);
            synchronized (lock) {
                if (myGen != gen) { closeQuiet(s); return; }
                socket = s;
            }
            emit("connected", "{}");
            readLoop(s, myGen);
        } catch (IOException | IllegalArgumentException e) {
            if (isCurrent(myGen)) emit("error", errJson("Não foi possível conectar: " + message(e)));
        }
    }

    @JavascriptInterface public void send(String line) {
        if (line == null) return;
        final Socket s;
        final int myGen;
        synchronized (lock) { s = socket; myGen = gen; }
        if (s == null || s.isClosed()) return;
        try {
            writer.execute(() -> {
                if (!isCurrent(myGen)) return;
                synchronized (txLock) {
                    try {
                        OutputStream os = s.getOutputStream();
                        os.write((line.replace('\n', ' ').replace('\r', ' ') + "\n").getBytes(StandardCharsets.UTF_8));
                        os.flush();
                    } catch (IOException e) {
                        closeSocket(s);
                        if (isCurrent(myGen)) emit("error", errJson("Falha ao enviar: " + message(e)));
                    }
                }
            });
        } catch (RejectedExecutionException e) { /* shutting down */ }
    }

    @JavascriptInterface public void stop() {
        reset();
    }

    private int reset() {
        ServerSocket oldServer;
        Socket oldSocket;
        synchronized (lock) {
            gen++;
            oldServer = server;
            oldSocket = socket;
            server = null;
            socket = null;
        }
        closeQuiet(oldServer);
        closeSocket(oldSocket);
        return gen;
    }

    private void closeSocket(Socket s) {
        if (s == null) return;
        closeQuiet(s);
    }

    private void readLoop(Socket s, int myGen) {
        try (BufferedReader r = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8), 8192)) {
            String line;
            while (isCurrent(myGen) && (line = readLine(r)) != null) {
                if (line.isEmpty()) continue;
                emit("line", line);
            }
            closeSocket(s);
            if (isCurrent(myGen)) emit("disconnected", "{}");
        } catch (IOException e) {
            closeSocket(s);
            if (isCurrent(myGen)) emit("disconnected", "{}");
        }
    }

    private static String readLine(BufferedReader r) throws IOException {
        StringBuilder sb = new StringBuilder(128);
        boolean any = false;
        boolean over = false;
        int c;
        while ((c = r.read()) != -1) {
            any = true;
            if (c == '\n') break;
            if (c == '\r') continue;
            if (sb.length() < MAX_LINE) sb.append((char) c);
            else over = true;
        }
        if (!any) return null;
        return over ? null : sb.toString();
    }

    private void emit(String type, String dataJson) {
        final String js = "window.__sinuca&&window.__sinuca.lanEvent(" + JSONObject.quote(type) + "," + JSONObject.quote(dataJson) + ")";
        ui.post(() -> {
            try { web.evaluateJavascript(js, null); } catch (Exception e) { /* webview gone */ }
        });
    }

    private static String hostingJson() {
        JSONObject o = new JSONObject();
        try {
            o.put("port", PORT);
            JSONArray ips = new JSONArray();
            for (String ip : localIps()) ips.put(ip);
            o.put("ips", ips);
        } catch (JSONException ignored) { /* never happens for plain values */ }
        return o.toString();
    }

    private static List<String> localIps() {
        List<String> out = new ArrayList<>();
        try {
            Enumeration<NetworkInterface> nics = NetworkInterface.getNetworkInterfaces();
            if (nics == null) return out;
            for (NetworkInterface nic : Collections.list(nics)) {
                try {
                    if (!nic.isUp() || nic.isLoopback()) continue;
                    for (InetAddress a : Collections.list(nic.getInetAddresses())) {
                        if (a instanceof Inet4Address && !a.isLoopbackAddress() && !a.isLinkLocalAddress()) {
                            String ip = a.getHostAddress();
                            if (ip != null && !out.contains(ip)) out.add(ip);
                        }
                    }
                } catch (Exception ignored) { /* skip bad nic */ }
            }
        } catch (Exception ignored) { /* no interfaces */ }
        return out;
    }

    private static String errJson(String message) {
        JSONObject o = new JSONObject();
        try { o.put("message", message); } catch (JSONException ignored) { /* plain string */ }
        return o.toString();
    }

    private static String message(Exception e) {
        String m = e.getMessage();
        return (m == null || m.isEmpty()) ? e.getClass().getSimpleName() : m;
    }

    private static void closeQuiet(ServerSocket s) {
        if (s == null) return;
        try { s.close(); } catch (IOException ignored) { /* already closed */ }
    }

    private static void closeQuiet(Socket s) {
        if (s == null) return;
        try { s.close(); } catch (IOException ignored) { /* already closed */ }
    }

    public void shutdown() {
        reset();
        pool.shutdownNow();
        writer.shutdownNow();
    }
}
