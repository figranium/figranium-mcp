import React from "react";
import { createRoot } from "react-dom/client";
import { Button, TextField, PasswordField, InlineAlert } from "bubblgum";

const mount = document.getElementById("auth-form");
const original = mount?.querySelector("form");
if (original) {
  const { request, base_url, api_key } = original.elements;
  const values = { request: request.value, baseUrl: base_url.value, apiKey: api_key.value };
  createRoot(mount).render(
    <form method="post" action="/authorize" className="auth-fields">
      <input type="hidden" name="request" value={values.request} />
      <TextField label="Figranium instance URL" name="base_url" type="url" inputMode="url" required autoComplete="url" defaultValue={values.baseUrl} placeholder="https://figranium.example.com" />
      <PasswordField label="API key" name="api_key" required autoComplete="off" defaultValue={values.apiKey} placeholder="Enter your API key" />
      <InlineAlert kind="info">Your API key is encrypted before storage. Your instance must be publicly reachable; localhost and private addresses are blocked.</InlineAlert>
      <div className="auth-submit"><Button type="submit" variant="primary" size="large">Connect Figranium</Button></div>
    </form>
  );
}
