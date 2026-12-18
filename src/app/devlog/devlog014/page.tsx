import { em } from "@/app/utils";
import ArticleTitle from "@/components/common/ArticleTitle";
import ContextBox from "@/components/common/ContextBox";
import EmbeddedVideo from "@/components/common/EmbeddedVideo";
import Link from "next/link";

export default function Devlog014() {
  return (
    <div className="content-area article-flex">
      <ArticleTitle title="Wayland Compositor" date="December 18, 2026" />

      <p>Today marks the end of phase 1, and the beginning of phase 2 for the project! We have a functional Wayland compositor that will serve as the foundation for the rest of Breezy. At this point, using the compositor isn't practical for everyday use, but that will start to change during phase 2. 🚀</p>
      <EmbeddedVideo videoSlug="RYor_ivKac4" altLink="https://odysee.com/@BreezyOSDev:2/devlog014:4" />

      <h2>Demo</h2>
      <p>The video includes a demo of the compositor, showing its capabilities and controls. As a quick summary, here are the list of controls available:</p>
      <ul>
        <li><code>Super + Esc</code>: Exits out of Breezy.</li>
        <li><span className="emph1">Applications:</span></li>
        <ul className="narrow">
          <li><code>Super + t</code>: Launches a basic terminal program. Other applications can be launched through the terminal.</li>
          <li><code>Super + q</code>: Closes the currently focused application.</li>
          <li><code>Super + &lt;arrow&gt;</code>: Changes the focused window.</li>
          <li><code>Super + Shift + &lt;arrow&gt;</code>: Moves the currently focused window.</li>
        </ul>
        <li><span className="emph1">Workspaces:</span></li>
        <ul className="narrow">
          <li><code>Super + [io]</code>: Changes to the workspace either [i]nwards or [o]utwards from the current.</li>
          <li><code>Super + Shift + [io]</code>: Moves the focused window to the workspace either [i]nwards or [o]utwards.</li>
          <li><code>Super + Ctrl + [io]</code>: Reorders the current workspace by moving it either [i]nwards or [o]utwards.</li>
        </ul>
      </ul>

      <h2>What's Coming up?</h2>
      <p>Now that the compositor is mostly functional, the next thing on our list is to make it accessible. This will come in two big pieces: the dashboard, and an installer.</p>
      <p>The <span className="emph1">dashboard</span> will be used to launch applications and configure all of your system settings (wifi, sound, etc). More capabilities will be added in the future, but for now, the focus is on making the OS accessible as a daily driver.</p>
      <p>The details about the <span className="emph1">installer</span> are still cloudy, but the goal is to provide some mechanism or set of steps that make it possible for users to install and use Breezy.</p>
      <ContextBox type="info">
        <p>"Phase 2" will be considered complete when a typical Linux user is able to install and use Breezy as their daily driver.</p>
      </ContextBox>
      <p>I'll also be changing up my video format for phase 2. Going forward, there will be two video formats to look out for: <span className="emph1">technical videos</span> that explain whatever random niche technology I'm learning about on the path to making Breezy, and <span className="emph1">project update videos</span> that are non-technical and focused on showcasing major updates to Breezy.</p>

      <h2>Recap</h2>
      <p>A full "phase 1 recap" is covered in the video, so if you're interested in that, do check it out!</p>

      <ContextBox type="note">
        <div className="article-flex">
          <h2>Related Links</h2>
          <p>Here's the PR containing the full changes for this devlog: <a href="https://github.com/breezy-os/breezy/pull/11">Github PR #11</a></p>
          <p>The Wayland protocol and its extensions can be easily browsed from here: <a href="https://wayland.app/protocols/">Wayland Protocol</a></p>
          <p>For links to any specific technologies discussed in previous devlogs, check out that devlog's page to the left.</p>
        </div>
      </ContextBox>
    </div>
  );
}
