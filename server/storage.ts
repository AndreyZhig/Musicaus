import { type Song, type InsertSong } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getSong(id: string): Promise<Song | undefined>;
  getAllSongs(): Promise<Song[]>;
  getRandomSongs(count: number): Promise<Song[]>;
  createSong(song: InsertSong): Promise<Song>;
}

export class MemStorage implements IStorage {
  private songs: Map<string, Song>;

  constructor() {
    this.songs = new Map();
    this.seedInitialSongs();
  }

  private seedInitialSongs() {
    const initialSongs: InsertSong[] = [
      {
        title: "Группа Крови",
        artist: "Кино",
        year: 1988,
        audioUrl: null,
      },
      {
        title: "Звезда по имени Солнце",
        artist: "Кино",
        year: 1989,
        audioUrl: null,
      },
      {
        title: "Vladimirsky Central",
        artist: "Mikhail Krug",
        year: 1998,
        audioUrl: null,
      },
      {
        title: "Комбайнёр",
        artist: "Любэ",
        year: 1989,
        audioUrl: null,
      },
      {
        title: "Что такое осень",
        artist: "ДДТ",
        year: 1992,
        audioUrl: null,
      },
      {
        title: "Мама",
        artist: "Жанна Фриске",
        year: 2004,
        audioUrl: null,
      },
      {
        title: "Я свободен",
        artist: "Кипелов",
        year: 2002,
        audioUrl: null,
      },
      {
        title: "Ветер",
        artist: "Nautilus Pompilius",
        year: 1988,
        audioUrl: null,
      },
      {
        title: "Постой, паровоз",
        artist: "Nautilus Pompilius",
        year: 1986,
        audioUrl: null,
      },
      {
        title: "Мурка",
        artist: "Traditional",
        year: 1920,
        audioUrl: null,
      },
      {
        title: "Выхода нет",
        artist: "Сплин",
        year: 2001,
        audioUrl: null,
      },
      {
        title: "Владимирская Русь",
        artist: "Любэ",
        year: 1993,
        audioUrl: null,
      },
      {
        title: "Между небом и землей",
        artist: "Валерий Леонтьев",
        year: 1991,
        audioUrl: null,
      },
      {
        title: "Малиновка",
        artist: "София Ротару",
        year: 1974,
        audioUrl: null,
      },
      {
        title: "Миллион алых роз",
        artist: "Алла Пугачёва",
        year: 1982,
        audioUrl: null,
      },
    ];

    initialSongs.forEach((song) => {
      const id = randomUUID();
      this.songs.set(id, { ...song, id, audioUrl: song.audioUrl ?? null });
    });
  }

  async getSong(id: string): Promise<Song | undefined> {
    return this.songs.get(id);
  }

  async getAllSongs(): Promise<Song[]> {
    return Array.from(this.songs.values());
  }

  async getRandomSongs(count: number): Promise<Song[]> {
    const allSongs = Array.from(this.songs.values());
    const shuffled = allSongs.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, allSongs.length));
  }

  async createSong(insertSong: InsertSong): Promise<Song> {
    const id = randomUUID();
    const song: Song = { ...insertSong, id, audioUrl: insertSong.audioUrl ?? null };
    this.songs.set(id, song);
    return song;
  }
}

export const storage = new MemStorage();
