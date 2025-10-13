import { expect, test } from "@playwright/experimental-ct-react";
import { MyComponent } from "./MyComponent";

test("should work", async ({ mount }) => {
  const component = await mount(<MyComponent />);
  await expect(component).toContainText("Hello, World 123!");
});