import { ListFilter, LogOut, MessageSquareDiff, Search, User } from "lucide-react";
import ThemeSwitch from "@/app/components/home/theme-switch";
import { Input } from "@/components/ui/input";
import { conversations } from "@/dummy-data/db";
import Conversation from "@/app/components/home/conversation";

const LeftPanel = () => {

	return (
		<div className="w-1/4 h-full border border-border bg-sidebar text-sidebar-foreground">

			{/* Header */}
			<div className="sticky top-0 z-10 bg-sidebar">
				<div className="flex justify-between p-3 items-center border-b border-border bg-secondary">
					<User size={24} />

					<div className="flex items-center gap-4">
						{/* TODO: Replace with <UserListDialog /> */}
						<MessageSquareDiff size={20} className="cursor-pointer" />

						<ThemeSwitch />

						<LogOut size={20} className="cursor-pointer hover:text-primary transition" />
					</div>
				</div>

				{/* Search bar */}
				<div className="p-3 flex items-center bg-sidebar">
					<div className="relative h-10 mx-3 flex-1">
						<Search
							className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
							size={18}
						/>

						<Input
							type="text"
							placeholder="Search or start a new chat"
							className="pl-10 py-2 text-sm w-full rounded bg-muted border border-border focus-visible:ring-primary"
						/>
					</div>

					<ListFilter className="cursor-pointer hover:text-primary transition" />
				</div>
			</div>

			{/* Chat list */}
			<div className="mt-2 flex flex-col gap-0 max-h-[80%] overflow-auto">
        {conversations.map((conversation) => (
          <Conversation key={conversation._id} conversation={conversation} />
        ))}
				{conversations.length === 0 && (
					<>
						<p className="text-center text-muted-foreground text-sm mt-3">
							No conversations yet
						</p>
						<p className="text-center text-muted-foreground text-sm mt-3">
							We understand you're an introvert, but you've got to start somewhere 😊
						</p>
					</>
				)}
			</div>
		</div>
	);
};

export default LeftPanel;
