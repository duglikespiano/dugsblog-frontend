import { GitHubCalendar } from "react-github-calendar";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import "./CommitHistory.css";

export default function CommitHistory() {
  return (
    <section id="commit-history" className="flex justify-center pt-15 pb-15">
      <OverlayScrollbarsComponent defer>
        <GitHubCalendar
          username="duglikespiano"
          labels={{
            totalCount: `{{count}} activities for the past year`,
          }}
        />
      </OverlayScrollbarsComponent>
    </section>
  );
}
