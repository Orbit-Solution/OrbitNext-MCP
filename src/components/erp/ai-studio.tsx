import { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  ArrowUpRight,
  ArrowUp,
  Copy,
  Plug,
  Terminal,
  Check,
  LoaderCircle,
  Bot,
  Code2,
  Braces,
  RefreshCw,
  PanelTop,
  CircleCheck,
  Plus,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "./shared";
import { toast } from "sonner";
const examples = [
  "Create a vehicle service management module.",
  "Build a tea plantation inventory dashboard.",
  "Create a custom supplier approval workflow.",
  "Build a customer loyalty system.",
  "Generate a monthly profitability report.",
  "Automate low-stock notifications.",
];
const config = JSON.stringify(
  {
    mcpServers: {
      orbitnext: {
        url: "https://demo.orbitnext.example/mcp",
        mode: "testing",
        tools: ["list_modules", "read_demo_records", "preview_module", "apply_demo_changes"],
      },
    },
  },
  null,
  2,
);
type Message = { role: "user" | "assistant"; text: string; prompt?: string };
export function AIStudio() {
  const [connected, setConnected] = useState<string[]>([]);
  const [testing, setTesting] = useState(false);
  const [tested, setTested] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);
  const [applied, setApplied] = useState(false);
  const [tab, setTab] = useState("playground");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("orbitnext-ai-messages");
      if (saved) setMessages(JSON.parse(saved));
    } catch {
      localStorage.removeItem("orbitnext-ai-messages");
    }
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, busy]);
  async function submit(value = prompt) {
    if (!value.trim() || busy) return;
    setPrompt("");
    setApplied(false);
    setBusy(true);
    const current: Message[] = [...messages, { role: "user", text: value }];
    setMessages(current);
    await new Promise((r) => setTimeout(r, 1000));
    const next: Message[] = [
      ...current,
      {
        role: "assistant",
        text: `I’ve prepared a concept for your request: “${value}”\n\nThe module includes a focused overview, searchable records, status tracking, and a summary report. It would reuse your OrbitNext workspace and LKR settings. You can review the simulated preview below before applying it.\n\nThis is a prototype response. No code is generated or live systems changed.`,
        prompt: value,
      },
    ];
    setMessages(next);
    localStorage.setItem("orbitnext-ai-messages", JSON.stringify(next));
    setBusy(false);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(config);
      toast.success("Demo configuration copied");
    } catch {
      toast.error("Clipboard unavailable. Select the configuration to copy it.");
    }
  }
  return (
    <>
      <PageHeading
        title="OrbitNext AI Studio"
        subtitle="Your business. Your ideas. A workspace that evolves with you."
      >
        <span className="status warning">MCP – Testing Stage</span>
      </PageHeading>
      <section className="studio-banner">
        <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-primary">
          <Sparkles className="size-4" />
          BUILT FOR WHAT’S NEXT
        </span>
        <h2 className="max-w-3xl text-3xl font-semibold leading-snug">
          Build your business software
          <br className="hidden sm:block" /> with your AI agents.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
          Build your business software with your AI agents. Customize, extend and evolve OrbitNext
          ERP without maintaining a dedicated development team.
        </p>
        <p className="mt-3 text-[11px] text-muted-foreground">
          For founders building beyond technology. All connections and AI responses are simulated
          during testing.
        </p>
      </section>
      <div className="studio-tabs my-6 flex gap-2 border-b border-border">
        {[
          ["playground", "Development playground", Sparkles],
          ["connections", "Agent connections", Plug],
          ["configuration", "MCP configuration", Terminal],
        ].map(([id, label, Icon]) => {
          const TabIcon = Icon as typeof Sparkles;
          return (
            <Button
              key={String(id)}
              variant="ghost"
              className={`rounded-none border-b-2 px-3 pb-4 pt-3 text-xs ${tab === id ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}
              onClick={() => setTab(String(id))}
            >
              <TabIcon />
              {String(label)}
            </Button>
          );
        })}
      </div>
      {tab === "connections" ? (
        <>
          <div className="mb-5">
            <h2 className="text-lg font-semibold">AI Agent Connections</h2>
            <p className="mt-2 text-xs text-muted-foreground">
              Bring your preferred AI agent. Integrations are currently under testing.
            </p>
          </div>
          <div className="agent-grid">
            {[
              { name: "ChatGPT", icon: Bot, desc: "Your conversational business partner" },
              { name: "Claude", icon: Sparkles, desc: "Thoughtful tools for complex ideas" },
              { name: "Cursor", icon: Code2, desc: "From a business idea to a workspace" },
              { name: "Other MCP agents", icon: Braces, desc: "Any MCP-compatible AI agent" },
            ].map((a) => (
              <div className="panel p-5" key={a.name}>
                <span className="grid size-10 place-content-center rounded bg-secondary">
                  <a.icon className="size-5" />
                </span>
                <h3 className="mt-5 font-semibold">{a.name}</h3>
                <p className="mt-2 min-h-8 text-xs text-muted-foreground">{a.desc}</p>
                <span className="status warning my-5">Testing · Simulated</span>
                <Button
                  variant={connected.includes(a.name) ? "secondary" : "outline"}
                  className="w-full text-xs"
                  onClick={() => {
                    setConnected((c) =>
                      c.includes(a.name) ? c.filter((n) => n !== a.name) : [...c, a.name],
                    );
                    toast.success(
                      connected.includes(a.name)
                        ? "Demo connection removed"
                        : "Simulated connection established — no external service connected",
                    );
                  }}
                >
                  {connected.includes(a.name) ? (
                    <>
                      <Check />
                      Demo connected
                    </>
                  ) : (
                    <>
                      <Plug />
                      Simulate connection
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </>
      ) : tab === "configuration" ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="panel p-6">
            <div className="flex justify-between">
              <h2 className="font-semibold">MCP Configuration</h2>
              <span className="status warning">Testing</span>
            </div>
            <p className="my-5 text-xs leading-6 text-muted-foreground">
              Demo endpoint only. This address is illustrative and is not a live MCP server.
            </p>
            <label className="field-label">Demo endpoint</label>
            <input readOnly className="field text-xs" value="https://demo.orbitnext.example/mcp" />
            <h3 className="mb-3 mt-6 text-xs font-semibold">Available demo tools</h3>
            {["list_modules", "read_demo_records", "preview_module", "apply_demo_changes"].map(
              (t) => (
                <div className="flex gap-2 border-b border-border py-3 font-mono text-xs" key={t}>
                  <Terminal className="size-3.5 text-primary" />
                  {t}
                </div>
              ),
            )}
            <Button
              className="mt-6"
              disabled={testing}
              onClick={async () => {
                setTesting(true);
                setTested(false);
                await new Promise((r) => setTimeout(r, 900));
                setTesting(false);
                setTested(true);
                toast.success("Simulated connection test passed");
              }}
            >
              {testing ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
              {testing ? "Testing…" : "Simulate connection test"}
            </Button>
            {tested && (
              <p className="mt-4 text-xs text-success">
                Demo test passed. No network request was made.
              </p>
            )}
          </section>
          <section className="panel p-6">
            <div className="flex justify-between">
              <h2 className="font-semibold">Agent configuration</h2>
              <Button variant="outline" size="sm" onClick={copy}>
                <Copy />
                Copy configuration
              </Button>
            </div>
            <pre className="mt-6 overflow-x-auto rounded-md bg-background p-5 text-[11px] leading-7 text-muted-foreground">
              {config}
            </pre>
            <p className="mt-5 text-xs text-muted-foreground">
              Illustrative configuration · Not for production use
            </p>
          </section>
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
          <section className="panel flex min-h-[560px] min-w-0 flex-col">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="size-4 text-primary" />
                AI Development Playground
              </div>
              <Button
                variant="ghost"
                size="icon"
                title="New conversation"
                aria-label="New conversation"
                onClick={() => {
                  setMessages([]);
                  localStorage.removeItem("orbitnext-ai-messages");
                  setApplied(false);
                }}
              >
                <Plus />
              </Button>
            </div>
            <div className="flex max-h-[480px] min-h-[350px] flex-1 flex-col gap-5 overflow-y-auto p-6">
              {messages.length === 0 ? (
                <div className="my-auto text-center">
                  <span className="mx-auto grid size-12 place-content-center rounded-lg bg-accent text-primary">
                    <Sparkles className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">What would you like to build?</h3>
                  <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-muted-foreground">
                    A new module. A smarter workflow. Your next big idea.
                  </p>
                  <div className="mt-6 grid gap-2 sm:grid-cols-2">
                    {examples.slice(0, 4).map((e) => (
                      <Button
                        key={e}
                        variant="outline"
                        className="h-auto min-h-14 justify-start whitespace-normal text-left text-[10px] leading-5"
                        onClick={() => submit(e)}
                      >
                        {e}
                        <ArrowUpRight className="ml-auto shrink-0 text-muted-foreground" />
                      </Button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((m, i) => (
                  <div
                    key={i}
                    className={`chat-message ${m.role === "user" ? "ml-auto bg-accent" : "mr-auto"}`}
                  >
                    <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold text-primary">
                      {m.role === "assistant" ? (
                        <>
                          <Sparkles className="size-3" />
                          OrbitNext AI · Simulated
                        </>
                      ) : (
                        "You"
                      )}
                    </div>
                    <p className="whitespace-pre-line">{m.text}</p>
                  </div>
                ))
              )}
              {busy && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <LoaderCircle className="size-4 animate-spin" />
                  Preparing your demo preview…
                </div>
              )}
              <div ref={end} />
            </div>
            <form
              className="m-4 mt-auto rounded-md border border-border bg-background p-3"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <textarea
                className="w-full resize-none bg-transparent text-xs leading-6"
                rows={2}
                aria-label="AI instruction"
                placeholder="Describe what you want to build…"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit();
                  }
                }}
              />
              <div className="flex items-center justify-between">
                <span className="text-[9px] text-muted-foreground">
                  Simulated AI · No models connected
                </span>
                <Button
                  size="icon"
                  className="h-7 w-7"
                  aria-label="Send prompt"
                  disabled={busy || !prompt.trim()}
                >
                  <ArrowUp />
                </Button>
              </div>
            </form>
          </section>
          <div className="space-y-5">
            <section className="panel">
              <div className="panel-heading mb-5">
                <h2>Module preview</h2>
                <PanelTop className="size-4 text-muted-foreground" />
              </div>
              {messages.some((m) => m.role === "assistant") ? (
                <div className="p-5 pt-0">
                  <span className="status mb-4">Simulated preview</span>
                  <h3 className="text-sm font-semibold">
                    {messages
                      .filter((m) => m.role === "assistant")
                      .at(-1)
                      ?.prompt?.replace(/^(Create|Build|Generate|Automate) (a |an )?/i, "")
                      .replace(/\.$/, "")}
                  </h3>
                  <div className="mt-5 grid grid-cols-3 gap-2 border-y border-border py-4">
                    {[
                      ["Records", "24"],
                      ["Completed", "18"],
                      ["Pending", "6"],
                    ].map(([l, v]) => (
                      <div key={l}>
                        <p className="text-[9px] text-muted-foreground">{l}</p>
                        <p className="mt-1 text-xl font-semibold">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-3">
                    {[
                      "Overview & performance",
                      "Searchable record directory",
                      "Workflow & status tracking",
                    ].map((t) => (
                      <div className="flex gap-2 text-[11px]" key={t}>
                        <CircleCheck className="size-3.5 text-success" />
                        {t}
                      </div>
                    ))}
                  </div>
                  <Button
                    className="mt-6 w-full"
                    disabled={applied}
                    onClick={() => {
                      setApplied(true);
                      localStorage.setItem("orbitnext-last-applied", messages.at(-1)?.prompt ?? "");
                      toast.success("Prototype action: changes applied to this demo preview only.");
                    }}
                  >
                    {applied ? (
                      <>
                        <Check />
                        Applied to demo
                      </>
                    ) : (
                      <>
                        <Zap />
                        Apply Changes
                      </>
                    )}
                  </Button>
                  <p className="mt-3 text-[9px] leading-5 text-muted-foreground">
                    Prototype action only. Your ERP modules are not modified.
                  </p>
                </div>
              ) : (
                <div className="px-6 pb-8 pt-5 text-center">
                  <PanelTop className="mx-auto size-10 text-border" />
                  <p className="mt-4 text-xs text-muted-foreground">
                    Your next idea will take shape here.
                  </p>
                  <p className="mt-2 text-[10px] text-muted-foreground">
                    Submit a prompt to see a simulated preview.
                  </p>
                </div>
              )}
            </section>
            <section>
              <h3 className="mb-3 text-xs font-semibold">A little inspiration</h3>
              {examples.slice(4).map((e) => (
                <Button
                  key={e}
                  variant="ghost"
                  className="mb-2 h-auto w-full justify-between whitespace-normal border border-border bg-card py-3 text-left text-[11px]"
                  onClick={() => submit(e)}
                >
                  {e}
                  <ArrowUpRight className="shrink-0" />
                </Button>
              ))}
              <div className="mt-5 flex gap-3 rounded-md bg-accent p-4">
                <Plug className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-medium">Bring your own AI agent</p>
                  <p className="mt-1 text-[10px] leading-5 text-muted-foreground">
                    ChatGPT, Claude, Cursor and more.
                  </p>
                  <Button
                    variant="link"
                    size="sm"
                    className="mt-1 h-6 px-0 text-[10px]"
                    onClick={() => setTab("connections")}
                  >
                    Explore connections <ArrowUpRight />
                  </Button>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}
    </>
  );
}
