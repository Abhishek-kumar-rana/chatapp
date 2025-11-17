"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Video, X } from "lucide-react";
import MessageInput from "@/app/components/home/message-input";
import MessageContainer from "@/app/components/home/message-container";
import ChatPlaceHolder from "@/app/components/home/chat-placeholder";
import GroupMembersDialog from "@/app/components/home/group-members-dialog";

const RightSidePanel = () => {
  const selectedConversation = true;
  if (!selectedConversation) return <ChatPlaceHolder />;

  const conversationName = "John Doe";
  const isGroup= true;

  return (
    <div className="w-3/4 flex flex-col bg-background text-foreground">

      {/* HEADER */}
      <div className="w-full sticky top-0 z-50">
        <div
          className="
            flex justify-between 
            bg-secondary 
            border-b border-border 
            p-3
          "
        >
          <div className="flex gap-3 items-center">
            <Avatar className="rounded-full">
              <AvatarImage
                src={"/placeholder.png"}
                className="object-cover rounded-full"
              />
              <AvatarFallback>
                <div className="animate-pulse bg-muted w-full h-full rounded-full" />
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col">
              <p className="text-sm font-medium text-foreground">{conversationName}</p>
              {isGroup && <GroupMembersDialog/>}
            </div>
          </div>

          <div className="flex items-center gap-7 mr-5 text-foreground">
            <a href="/video-call" target="_blank">
              <Video size={23} className="opacity-80 hover:opacity-100 transition" />
            </a>
            <X size={18} className="cursor-pointer opacity-70 hover:opacity-100 transition" />
          </div>
        </div>
      </div>

      {/* CHAT MESSAGES */}
      <MessageContainer />

      {/* MESSAGE INPUT */}
      <MessageInput />
    </div>
  );
};

export default RightSidePanel;
