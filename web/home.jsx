import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Accordion, Button, ButtonGroup, CodeBlock, Dialog, IconButton, SelectField, SiteHeader } from "bubblgum";
import { IconBrandDiscord, IconBrandGithub } from "@tabler/icons-react";
import content from "./content.json";

const site = "https://figranium.dev";
const github = "https://github.com/figranium/figranium-mcp";
const discord = "https://discord.com/invite/kPmfbgu9Xn";
const items = ["About", "Design", "Projects", "Docs", "Blog"].map(label => ({
  label, value: label.toLowerCase(), href: site + "/" + label.toLowerCase()
}));
const clientNames = ["ChatGPT", "Claude", "Gemini", "Antigravity", "Copilot", "Codex", "Cursor", "Claude Code", "Manus", "Any MCP client"];
const icons = Object.fromEntries(clientNames.map(name => [name, function ClientIcon({ size = 21 }) {
  return <img className="client-icon" src={content.clients[name].icon} width={size} height={size} alt="" />;
}]));

function Brand() {
  return <a className="brand" href={site} aria-label="Figranium home"><img src="/web-assets/icons/logo.svg" alt="Figranium" /></a>;
}

function Header() {
  return <div className="site-header">
    <SiteHeader position="inline" density="compact" label="Figranium navigation" items={items} brand={<Brand />}
      actions={<div className="header-actions">
        <IconButton href={discord} icon={IconBrandDiscord} label="Discord" variant="tertiary" />
        <Button href={github} icon={IconBrandGithub} size="small" variant="secondary">GitHub</Button>
      </div>} />
  </div>;
}

function App() {
  const [client, setClient] = useState("ChatGPT");
  const [open, setOpen] = useState(false);
  const show = name => { setClient(name); setOpen(true); };
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content">
      <section className="hero">
        <div className="hero-copy">
          <h1>Browser tasks for your AI agents.</h1>
          <p>Connect your AI client to Figranium Browsers. Find, create and run reusable website tasks through the Model Context Protocol.</p>
          <div className="hero-actions">
            <ButtonGroup label="Get started">
              <Button size="large" variant="primary" onClick={() => show("ChatGPT")}>Connect Figranium</Button>
              <Button size="large" variant="secondary" href={github}>View MCP source</Button>
            </ButtonGroup>
          </div>
          <h2 className="client-heading">Choose your MCP client</h2>
          <div className="client-grid">
            {clientNames.map(name => <Button key={name} variant="secondary" icon={icons[name]} onClick={() => show(name)}>{name}</Button>)}
          </div>
        </div>
      </section>
      <section className="faq-section">
        <h2>Frequently asked questions</h2>
        <Accordion items={content.faq.map((item,i) => ({ ...item, id: String(i), content: <p>{item.content}</p> }))} />
      </section>
    </main>
    <footer className="site-footer">
      <div className="footer-row"><Brand /><nav aria-label="Footer navigation">{items.map(item => <a key={item.value} href={item.href}>{item.label}</a>)}</nav></div>
      <div className="footer-row footer-bottom"><span>© 2026 Figranium</span><nav aria-label="Legal and community"><a href={discord}>Discord</a><a href={github}>GitHub</a><a href={site + "/privacy"}>Privacy</a><a href={site + "/terms"}>Terms</a></nav></div>
    </footer>
    <Dialog open={open} onClose={() => setOpen(false)} title={"Connect to " + client}>
      <div className="connect-body">
        <div className="connect-clients" aria-label="MCP clients">
          {clientNames.map(name => <Button key={name} size="small" variant={client === name ? "primary" : "secondary"} pressed={client === name} icon={icons[name]} onClick={() => setClient(name)}>{name}</Button>)}
        </div>
        <div className="mobile-client-select"><SelectField label="MCP client" options={clientNames.map(name => ({label:name,value:name}))} value={client} onChange={e => setClient(e.target.value)} /></div>
        <div className="connect-steps" key={client}>
          {content.clients[client].steps.map((step, i) => step.code ? <CodeBlock key={i} code={step.code} language={step.code.startsWith("https:") ? "MCP endpoint" : step.code.startsWith("FIGRANIUM") ? "Environment variables" : "Terminal"} /> : <p key={i}>{step.text}</p>)}
        </div>
      </div>
    </Dialog>
  </>;
}
createRoot(document.getElementById("app")).render(<App />);
