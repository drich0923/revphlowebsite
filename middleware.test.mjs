import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest } from "next/server.js";
import { middleware } from "./middleware.ts";

function status(country, path, method = "GET") {
  const request = new NextRequest("https://www.revphlo.com" + path, { geo: { country }, method });
  return middleware(request).status;
}

test("South African buyers can load agency checkout and its dependencies", () => {
  for (const path of [
    "/agency-checkout?ref=partner", "/terms-of-service", "/privacy-policy",
    "/_next/static/chunks/app/agency-checkout/page.js", "/_next/static/css/site.css",
    "/_next/image?url=%2Flogo.png&w=384&q=75", "/logo.png", "/favicon.ico",
  ]) {
    assert.equal(status("ZA", path), 200, path);
  }
  assert.equal(status("ZA", "/agency-checkout", "HEAD"), 200);
  assert.equal(status("ZA", "/api/firstpromoter/signup", "POST"), 200);
});

test("the South Africa exception keeps unrelated pages and actions blocked", () => {
  for (const path of ["/", "/checkout", "/agency-checkout/other", "/demo", "/_next/image?url=%2Fother.png"]) {
    assert.equal(status("ZA", path), 403, path);
  }
  assert.equal(status("ZA", "/agency-checkout", "POST"), 403);
  assert.equal(status("ZA", "/api/demo-lead", "POST"), 403);
});

test("the exception does not change access for other countries", () => {
  for (const country of ["NG", "IN", "PK"]) {
    assert.equal(status(country, "/agency-checkout"), 403);
    assert.equal(status(country, "/api/firstpromoter/signup", "POST"), 403);
  }
  assert.equal(status("US", "/agency-checkout"), 200);
  assert.equal(status("US", "/checkout"), 200);
});
