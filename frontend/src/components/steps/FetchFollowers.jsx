import { useState } from "react";
import { Download, Users } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/Card";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import Badge from "../ui/Badge";

export default function FetchFollowers({ mainAccount, onNext }) {
  const [apifyKey, setApifyKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [followerCount, setFollowerCount] = useState(null);

  const handleFetch = async (e) => {
    e.preventDefault();
    setError("");

    if (!apifyKey) {
      setError("Please enter your Apify API key.");
      return;
    }

    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 3000));
      setFollowerCount(247);
    } catch {
      setError("Failed to fetch followers. Check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Download size={22} className="text-[var(--spotify-green)] shrink-0" />
          Fetch Followers
        </CardTitle>
        <CardDescription>
          Use your Apify API key to scrape followers from{" "}
          <span className="font-bold text-white">@{mainAccount?.username}</span>
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleFetch}>
        <CardContent>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <Label htmlFor="apify-key">Apify API Key</Label>
              <Input
                id="apify-key"
                type="password"
                placeholder="apify_api_xxxxxxxx"
                value={apifyKey}
                onChange={(e) => setApifyKey(e.target.value)}
                disabled={loading || followerCount !== null}
              />
            </div>

            {followerCount !== null && (
              <div
                className="flex items-center gap-3 rounded-xl text-[var(--spotify-green)]"
                style={{ padding: "16px", background: "rgba(30,215,96,0.1)" }}
              >
                <Users size={18} className="shrink-0" />
                <span className="text-sm font-bold">{followerCount} followers fetched</span>
                <Badge variant="success" className="ml-auto">Saved</Badge>
              </div>
            )}

            {error && (
              <p className="text-sm text-[var(--color-negative)]">{error}</p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          {followerCount === null ? (
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Fetching followers..." : "Fetch Followers"}
            </Button>
          ) : (
            <Button type="button" className="w-full" onClick={() => onNext({ apifyKey, followerCount })}>
              Continue
            </Button>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
