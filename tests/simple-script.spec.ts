import { test, expect } from "@playwright/test";
import { log } from "node:console";

//headless : we cant see browser
//headed : we can see browser
// command : npx playwright test --headed
//command : to run page -> npx playwright test

test("verify title", async ({ browser }) => {
  //step1 -> await click()
  //step2 -> await fill()
  //step3 -> await click()

  const context = await browser.newContext();

  const page = await context.newPage();

  await page.waitForTimeout(5000);

  await page.goto("https:\\www.google.com");

  const actuallTitle = await page.title();

  console.log(`Google title is : ${actuallTitle}`);

  const expectedTitle = "Google";

  /*
  if (actuallTitle === expectedTitle) {
    console.log("Title matched");
  } else {
    console.log("Title  mis-matched");
  }
    */
  expect(actuallTitle).toBe(expectedTitle);
});
