import Hyprland from "gi://AstalHyprland";
import { Accessor, createBinding, createComputed, Node } from "gnim";

const hyprland = Hyprland.get_default();
const focusedWorkspace = createBinding(hyprland, "focusedWorkspace");
const workspaceList = createBinding(hyprland, "workspaces");

const MAX_WORKSPACES = 5;

export function Workspaces() {
	return (
		<box cssName="Workspaces" spacing={4}>
			{Array.from({ length: MAX_WORKSPACES }, (_, i) => {
				const id = i + 1;

				return (
					<button
						class={createComputed(() => {
							const focused = focusedWorkspace();
							const activeWorkspaces = workspaceList();
							const isFocused = focused?.id === id;
							const isActive = activeWorkspaces.some((w) => w.id === id);
							return isFocused ? "focused" : isActive ? "active" : "empty";
						})}
						label={createComputed(() => {
							const focused = focusedWorkspace();
							const activeWorkspaces = workspaceList();
							const isFocused = focused?.id === id;
							const isActive = activeWorkspaces.some((w) => w.id === id);
							return isFocused ? String(id) : isActive ? "●" : "○";
						})}
						onClicked={() => hyprland.message_async(`dispatch workspace ${id}`, () => { })
						}
					/>
				);
			})}
		</box>
	);
}
