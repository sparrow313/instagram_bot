import { useState } from "react";
import { Play, Square, CheckCircle, XCircle, Clock, Bot } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/Card";
import Button from "../ui/Button";
import Progress from "../ui/Progress";
import Badge from "../ui/Badge";

export default function Automation({ followerData, newAccount }) {
  const [action, setAction] = useState("block");
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const totalFollowers = followerData?.followerCount || 0;

  const handleStart = async () => {
    setRunning(true);
    setLogs([]);
    setProgress(0);
    setDone(false);

    const total = Math.min(totalFollowers, 10);
    for (let i = 1; i <= total; i++) {
      await new Promise((r) => setTimeout(r, 1000));
      const status = Math.random() > 0.2 ? action + "ed" : "error";
      setLogs((prev) => [
        ...prev,
        { username: `user_${i}`, status, time: new Date().toLocaleTimeString() },
      ]);
      setProgress(Math.round((i / total) * 100));
    }

    setRunning(false);
    setDone(true);
  };

  const handleStop = () => {
    setRunning(false);
  };

  const statusIcon = (status) => {
    if (status.includes("ed")) return <CheckCircle size={14} className="text-[var(--spotify-green)]" />;
    if (status === "error") return <XCircle size={14} className="text-[var(--color-negative)]" />;
    return <Clock size={14} className="text-[var(--text-secondary)]" />;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Bot size={22} className="text-[var(--spotify-green)] shrink-0" />
          Automation
        </CardTitle>
        <CardDescription>
          Running as <span className="font-bold text-white">@{newAccount?.username}</span>
          {" · "}{totalFollowers} followers to process
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

          {/* Action selector */}
          <div
            className="grid grid-cols-2"
            style={{ gap: "8px", padding: "6px", borderRadius: "12px", background: "var(--bg-base)" }}
          >
            <Button
              variant={action === "block" ? "default" : "ghost"}
              size="sm"
              className="w-full rounded-lg"
              onClick={() => setAction("block")}
              disabled={running}
            >
              Block
            </Button>
            <Button
              variant={action === "follow" ? "default" : "ghost"}
              size="sm"
              className="w-full rounded-lg"
              onClick={() => setAction("follow")}
              disabled={running}
            >
              Follow
            </Button>
          </div>

          {/* Progress bar */}
          {(running || done) && (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--text-secondary)]">Progress</span>
                <span className="font-bold text-[var(--spotify-green)]">{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}

          {/* Log output */}
          {logs.length > 0 && (
            <div
              className="overflow-y-auto rounded-xl"
              style={{
                maxHeight: "224px",
                background: "var(--bg-base)",
                border: "1px solid var(--card-border)",
              }}
            >
              {logs.map((log, i) => (
                <div
                  key={i}
                  className="flex min-w-0 items-center text-sm hover:bg-[var(--bg-elevated)] transition-colors"
                  style={{ gap: "12px", padding: "12px 16px" }}
                >
                  {statusIcon(log.status)}
                  <span className="font-mono text-xs text-[var(--text-secondary)] shrink-0">{log.time}</span>
                  <span className="text-white flex-1 min-w-0 truncate">{log.username}</span>
                  <Badge variant={log.status.includes("ed") ? "success" : "destructive"}>
                    {log.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}

          {done && (
            <div
              className="flex items-center gap-3 rounded-xl text-[var(--spotify-green)]"
              style={{ padding: "16px", background: "rgba(30,215,96,0.1)" }}
            >
              <CheckCircle size={18} className="shrink-0" />
              <span className="text-sm font-bold">Automation complete</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter style={{ gap: "12px" }}>
        {!running && !done && (
          <Button className="w-full" onClick={handleStart}>
            <Play size={16} />
            Start {action === "block" ? "Blocking" : "Following"}
          </Button>
        )}
        {running && (
          <Button variant="destructive" className="w-full" onClick={handleStop}>
            <Square size={16} />
            Stop
          </Button>
        )}
        {done && (
          <Button variant="secondary" className="w-full" onClick={() => { setDone(false); setLogs([]); setProgress(0); }}>
            Run Again
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
