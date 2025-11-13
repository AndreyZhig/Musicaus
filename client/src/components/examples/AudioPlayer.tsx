import AudioPlayer from "../AudioPlayer";
import { Card } from "@/components/ui/card";

export default function AudioPlayerExample() {
  return (
    <div className="p-6 max-w-md mx-auto">
      <Card className="p-6">
        <AudioPlayer 
          duration={30}
          onPlaybackComplete={() => console.log("Playback complete")}
        />
      </Card>
    </div>
  );
}
