import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";
import Image from "next/image";

const ChatPlaceHolder = () => {
  return (
    <div className="w-3/4 bg-secondary flex flex-col items-center justify-center py-10 text-foreground">

      <div className="flex flex-col items-center w-full justify-center py-10 gap-4">
        <Image
          src={"/desktop-hero.png"}
          alt="Hero"
          width={320}
          height={188}
        />

        <p className="text-3xl font-extralight mt-5 mb-2 text-foreground">
          Download WhatsApp for Windows
        </p>

        <p className="w-1/2 text-center text-muted-foreground text-sm">
          Make calls, share your screen and get a faster experience when you download the Windows app.
        </p>

        <Button className="rounded-full my-5 bg-primary text-primary-foreground hover:bg-primary/90">
          Get from Microsoft Store
        </Button>
      </div>

      <p className="w-1/2 mt-auto text-center text-muted-foreground text-xs flex items-center justify-center gap-1">
        <Lock size={10} /> Your personal messages are end-to-end encrypted
      </p>
    </div>
  );
};

export default ChatPlaceHolder;
