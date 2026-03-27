import { Command } from "commander";
import { generateLlmsMarkdown } from "llmfood";

import {
  BASE_URL,
  BUILD_DIR,
  CUSTOM_LLM_FILES,
  IGNORE_PATTERNS,
  LLMS_TXT_ROOT_CONTENT,
  SECTION_ORDER,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "./config";

export function createLlmsCommand() {
  const llmsCommand = new Command("llms")
    .description("Generate Markdown files from built HTML pages for LLM consumption")
    .action(async () => {
      console.log("Generating LLM-friendly Markdown files...");
      await generateLlmsMarkdown({
        baseUrl: BASE_URL,
        buildDir: BUILD_DIR,
        customFiles: CUSTOM_LLM_FILES,
        ignorePatterns: IGNORE_PATTERNS,
        rootContent: LLMS_TXT_ROOT_CONTENT,
        sectionLabels: { api: "API" },
        sectionOrder: SECTION_ORDER,
        siteDescription: SITE_DESCRIPTION,
        siteTitle: SITE_TITLE,
      });
      console.log("\nDone!");
    });

  return llmsCommand;
}

export const llmsCmd = createLlmsCommand();
