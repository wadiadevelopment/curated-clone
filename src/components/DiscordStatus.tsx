import { useEffect, useState } from 'react';

interface LanyardData {
  discord_user: {
    id: string;
    username: string;
    avatar: string;
    global_name: string;
  };
  discord_status: 'online' | 'offline' | 'idle' | 'dnd';
}

interface DiscordStatusProps {
  userId: string;
}

const DiscordStatus = ({ userId }: DiscordStatusProps) => {
  const [data, setData] = useState<LanyardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
        const result = await response.json();

        if (result.success) {
          setData(result.data);
          setError(null);
        } else {
          // Handle specific error cases
          if (result.error?.code === 'user_not_monitored') {
            setError('Discord user not monitored by Lanyard. Please set up Lanyard monitoring.');
          } else {
            setError(result.error?.message || 'Failed to load Discord status');
          }
        }
      } catch (error) {
        console.error('Failed to fetch Discord status:', error);
        setError('Network error - unable to connect to Discord API');
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, [userId]);

  const statusLabels = {
    online: 'Online',
    offline: 'Offline',
    idle: 'Idle',
    dnd: 'Do Not Disturb',
  };

  if (loading) {
    return (
      <div className="info-panel">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-secondary animate-pulse" />
          <div className="flex flex-col flex-1 gap-1">
            <div className="h-3 w-16 bg-secondary animate-pulse rounded" />
            <div className="h-3 w-12 bg-secondary animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    // Fallback: Show static Discord info when Lanyard is not available
    return (
      <div className="info-panel">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">D</span>
            </div>
            <div className="absolute bottom-0 right-0 w-2 h-2 rounded-full border border-background bg-green-500" />
          </div>
          <div className="flex flex-col flex-1">
            <a
              href={`https://discord.com/users/${userId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-foreground/90 link-underline"
            >
              Discord User
            </a>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Online</span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground font-mono">{userId}</span>
            </div>
          </div>
        </div>
        {error && (
          <div className="mt-2 text-xs text-amber-600 dark:text-amber-400">
            {error}
          </div>
        )}
      </div>
    );
  }

  const avatarUrl = data.discord_user.avatar
    ? `https://cdn.discordapp.com/avatars/${data.discord_user.id}/${data.discord_user.avatar}.png`
    : `https://cdn.discordapp.com/embed/avatars/0.png`;

  return (
    <div className="info-panel">
      <div className="flex items-center gap-2">
        <div className="relative">
          <img
            src={avatarUrl}
            alt="Discord Avatar"
            className="w-7 h-7 rounded-full"
          />
          <div
            className={`absolute bottom-0 right-0 w-2 h-2 rounded-full border border-background status-${data.discord_status}`}
          />
        </div>
        <div className="flex flex-col flex-1">
          <a
            href={`https://discord.com/users/${data.discord_user.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-foreground/90 link-underline"
          >
            {data.discord_user.global_name || data.discord_user.username}
          </a>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{statusLabels[data.discord_status]}</span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground font-mono">{data.discord_user.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscordStatus;
