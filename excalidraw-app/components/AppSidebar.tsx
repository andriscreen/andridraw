import { DefaultSidebar, Sidebar } from "@excalidraw/excalidraw";
import {
  messageCircleIcon,
  presentationIcon,
} from "@excalidraw/excalidraw/components/icons";

import "./AppSidebar.scss";

export const AppSidebar = () => {
  return (
    <DefaultSidebar>
      <DefaultSidebar.TabTriggers>
        <Sidebar.TabTrigger tab="comments" aria-label="Comments">
          {messageCircleIcon}
        </Sidebar.TabTrigger>
        <Sidebar.TabTrigger tab="presentation" aria-label="Presentations">
          {presentationIcon}
        </Sidebar.TabTrigger>
      </DefaultSidebar.TabTriggers>
      <Sidebar.Tab tab="comments">
        <div className="app-sidebar-status">
          <h2>Comments</h2>
          <p>Comments are not part of this standalone editor.</p>
        </div>
      </Sidebar.Tab>
      <Sidebar.Tab tab="presentation" className="px-3">
        <div className="app-sidebar-status">
          <h2>Presentations</h2>
          <p>Presentation mode is not part of this standalone editor.</p>
        </div>
      </Sidebar.Tab>
    </DefaultSidebar>
  );
};
