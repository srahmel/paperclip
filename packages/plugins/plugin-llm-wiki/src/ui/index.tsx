export { SidebarLink, SettingsPage, WikiPage, WikiRouteSidebar } from "./app.js";
import { useCoordinatorSidebarLink } from "./coordinator-sidebar-link.js";

const coordinatorLabel = () => "Wiki";

export function CoordinatorWikiLink() {
  useCoordinatorSidebarLink("/wiki", coordinatorLabel, "M12 5v15M12 5C9 3 6 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z");
  return null;
}
