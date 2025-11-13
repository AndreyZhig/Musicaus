import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Music_game_hero_illustration_79906172.png";
import { Music2 } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center">
            <Music2 className="w-20 h-20 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Музыкальная Игра
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            Угадайте год, название и исполнителя!
          </p>
        </div>
        
        <div className="space-y-3">
          <p className="text-white/80 text-lg">
            Слушайте музыку, голосуйте за год выпуска и зарабатывайте очки. 
            Самая близкая догадка получает 1 очко, а угадавший всё получает 3 очка!
          </p>
        </div>

        <Button 
          size="lg" 
          className="h-14 px-12 text-lg font-bold"
          onClick={onStart}
          data-testid="button-start-game"
        >
          Начать Игру
        </Button>
      </div>
    </div>
  );
}
