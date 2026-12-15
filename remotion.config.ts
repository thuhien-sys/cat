import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Render one frame at a time. With several browser tabs in parallel, about one frame in four
// was captured before the lower third had been painted (a blank white bar, or the red tab
// without its words); one tab renders every frame whole and is about as fast here.
Config.setConcurrency(1);
