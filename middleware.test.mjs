import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest } from "next/server.js";
import { middleware } from "./middleware.ts";

function status(country, path, method = "GET") {
  const request = new NextRequest("https://www.revphlo.com" + path, { geo: { country }, method });
  return middleware(request).status;
}

test("South African visitors can access the entire website", () => {
  for (const path of [
    "/", "/demo", "/blog", "/checkout", "/api/health",
    "/agency-checkout?ref=partner", "/terms-of-service", "/privacy-policy",
    "/_next/static/chunks/app/agency-checkout/page.js", "/_next/static/css/site.css",
    "/_next/image?url=%2Flogo.png&w=384&q=75", "/logo.png", "/favicon.ico",
  ]) {
    assert.equal(status("ZA", path), 200, path);
  }
  assert.equal(status("ZA", "/agency-checkout", "HEAD"), 200);
  assert.equal(status("ZA", "/api/firstpromoter/signup", "POST"), 200);
  assert.equal(status("ZA", "/api/demo-lead", "POST"), 200);
});

test("access rules for other countries stay in effect", () => {
  for (const country of ["NG", "IN", "PK"]) {
    assert.equal(status(country, "/"), 403);
    assert.equal(status(country, "/agency-checkout"), 403);
    assert.equal(status(country, "/api/firstpromoter/signup", "POST"), 403);
  }
  assert.equal(status("US", "/agency-checkout"), 200);
  assert.equal(status("US", "/checkout"), 200);
});
