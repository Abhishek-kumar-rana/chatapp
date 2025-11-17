import { MessageSeenSvg } from "@/lib/svgs";
import { formatDate } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { ImageIcon, Users, VideoIcon } from "lucide-react";

const Conversation = ({ conversation }: { conversation: any }) => {
  const conversationImage = conversation.groupImage;
  const conversationName = conversation.groupName || "Private Chat";
  const lastMessage = conversation.lastMessage;
  const lastMessageType = lastMessage?.messageType;
  const authUser = { _id: "user1" };

  return (
    <>
      <div
        className="
          flex gap-1 items-center p-3
          hover:bg-accent cursor-pointer
          transition-colors
        "
      >
        <Avatar className="border border-border flex overflow-visible relative rounded-full w-12 h-10 ">
          {conversation.isOnline && (
            <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-primary rounded-full border-2 border-background" />
          )}

          <AvatarImage
            src={conversationImage || "/placeholder.png"}
            className="object-cover rounded-full"
          />

          <AvatarFallback>
            <div className="animate-pulse bg-muted w-full h-full rounded-full"></div>
          </AvatarFallback>
        </Avatar>

        <div className="w-full">
          <div className="flex items-center">
            <h3 className="text-xs lg:text-sm font-medium text-foreground">
              {conversationName}
            </h3>

            <span className="text-[10px] lg:text-xs text-muted-foreground ml-auto">
              {formatDate(lastMessage?._creationTime || conversation._creationTime)}
            </span>
          </div>

          <p className="text-[12px] mt-1 text-muted-foreground flex items-center gap-1">
            {lastMessage?.sender === authUser?._id ? <MessageSeenSvg /> : ""}

            {conversation.isGroup && <Users size={15} className="opacity-70" />}

            {!lastMessage && "Say Hi!"}

            {lastMessageType === "text" ?
              lastMessage?.content.length > 30 ? (
                <span className="text-xs">
                  {lastMessage?.content.slice(0, 30)}...
                </span>
              ) : (
                <span className="text-xs">{lastMessage?.content}</span>
              ) : <span className="text-xs">{lastMessage?.content}</span>}

            {lastMessageType === "image" && <ImageIcon size={15} />}
            {lastMessageType === "video" && <VideoIcon size={15} />}
          </p>
        </div>
      </div>

      <hr className="h-[1px] mx-1 bg-border" />
    </>
  );
};

export default Conversation;
