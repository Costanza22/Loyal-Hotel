import React, { useState, useEffect, useRef } from 'react';

const MusicPlayerWindow = () => {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [activePlaylist, setActivePlaylist] = useState('hotel');
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [repeatMode, setRepeatMode] = useState('none'); // none, one, all
  const [shuffleMode, setShuffleMode] = useState(false);
  const audioRef = useRef(null);

  // Playlists temáticas do hotel
  const playlists = {
    hotel: {
      name: '🏨 Hotel Lounge',
      description: 'Música ambiente para relaxar no hotel',
      tracks: [
        {
          id: 1,
          title: 'Sunset Dreams',
          artist: 'Hotel Orchestra',
          duration: '3:45',
          genre: 'Ambient',
          mood: 'Relaxing'
        },
        {
          id: 2,
          title: 'Ocean Breeze',
          artist: 'Spa Sounds',
          duration: '4:12',
          genre: 'Nature',
          mood: 'Calming'
        },
        {
          id: 3,
          title: 'Evening Jazz',
          artist: 'Lobby Band',
          duration: '5:23',
          genre: 'Jazz',
          mood: 'Sophisticated'
        },
        {
          id: 4,
          title: 'Morning Coffee',
          artist: 'Breakfast Music',
          duration: '3:18',
          genre: 'Acoustic',
          mood: 'Energizing'
        },
        {
          id: 5,
          title: 'Poolside Vibes',
          artist: 'Summer Sounds',
          duration: '4:56',
          genre: 'Chill',
          mood: 'Fun'
        }
      ]
    },
    spa: {
      name: '🧘 Spa & Wellness',
      description: 'Música para relaxamento e bem-estar',
      tracks: [
        {
          id: 6,
          title: 'Zen Garden',
          artist: 'Meditation Masters',
          duration: '6:34',
          genre: 'Meditation',
          mood: 'Peaceful'
        },
        {
          id: 7,
          title: 'Crystal Waters',
          artist: 'Nature Sounds',
          duration: '5:45',
          genre: 'Ambient',
          mood: 'Healing'
        },
        {
          id: 8,
          title: 'Forest Whispers',
          artist: 'Earth Music',
          duration: '7:12',
          genre: 'Nature',
          mood: 'Grounding'
        },
        {
          id: 9,
          title: 'Tibetan Bells',
          artist: 'Spiritual Sounds',
          duration: '4:28',
          genre: 'World',
          mood: 'Transcendent'
        }
      ]
    },
    restaurant: {
      name: '🍽️ Restaurant Ambiance',
      description: 'Música para o restaurante do hotel',
      tracks: [
        {
          id: 10,
          title: 'Dinner Jazz',
          artist: 'Fine Dining Band',
          duration: '4:33',
          genre: 'Jazz',
          mood: 'Elegant'
        },
        {
          id: 11,
          title: 'Wine & Dine',
          artist: 'Culinary Music',
          duration: '3:56',
          genre: 'Classical',
          mood: 'Refined'
        },
        {
          id: 12,
          title: 'Chef\'s Special',
          artist: 'Kitchen Orchestra',
          duration: '5:17',
          genre: 'Fusion',
          mood: 'Creative'
        }
      ]
    },
    party: {
      name: '🎉 Party & Events',
      description: 'Música para eventos e festas',
      tracks: [
        {
          id: 13,
          title: 'Celebration Time',
          artist: 'Event DJ',
          duration: '3:42',
          genre: 'Dance',
          mood: 'Energetic'
        },
        {
          id: 14,
          title: 'Wedding Waltz',
          artist: 'Romantic Orchestra',
          duration: '4:15',
          genre: 'Classical',
          mood: 'Romantic'
        },
        {
          id: 15,
          title: 'Birthday Bash',
          artist: 'Party Band',
          duration: '3:28',
          genre: 'Pop',
          mood: 'Fun'
        }
      ]
    }
  };

  const currentPlaylist = playlists[activePlaylist];
  const currentTrackData = currentPlaylist.tracks[currentTrack];

  // Simular áudio (em um app real, usaria Web Audio API)
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = prev + 1;
          if (newTime >= duration) {
            handleNext();
            return 0;
          }
          return newTime;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, duration]);

  // Definir duração quando a música muda
  useEffect(() => {
    if (currentTrackData) {
      const [minutes, seconds] = currentTrackData.duration.split(':').map(Number);
      setDuration(minutes * 60 + seconds);
      setCurrentTime(0);
    }
  }, [currentTrackData]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (repeatMode === 'one') {
      setCurrentTime(0);
      return;
    }
    
    if (shuffleMode) {
      const randomIndex = Math.floor(Math.random() * currentPlaylist.tracks.length);
      setCurrentTrack(randomIndex);
    } else {
      if (currentTrack < currentPlaylist.tracks.length - 1) {
        setCurrentTrack(currentTrack + 1);
      } else if (repeatMode === 'all') {
        setCurrentTrack(0);
      }
    }
  };

  const handlePrevious = () => {
    if (currentTime > 3) {
      setCurrentTime(0);
    } else if (currentTrack > 0) {
      setCurrentTrack(currentTrack - 1);
    }
  };

  const handleVolumeChange = (e) => {
    setVolume(e.target.value);
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;
    setCurrentTime(newTime);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleRepeat = () => {
    const modes = ['none', 'one', 'all'];
    const currentIndex = modes.indexOf(repeatMode);
    setRepeatMode(modes[(currentIndex + 1) % modes.length]);
  };

  const toggleShuffle = () => {
    setShuffleMode(!shuffleMode);
  };

  const getRepeatIcon = () => {
    switch (repeatMode) {
      case 'one': return '🔂';
      case 'all': return '🔁';
      default: return '🔁';
    }
  };

  return (
    <div className="music-player-container">
      <div className="music-player-header">
        <h2>🎵 Hotel Music Player</h2>
        <div className="player-status">
          <span className={`status-indicator ${isPlaying ? 'playing' : 'paused'}`}>
            {isPlaying ? '▶️' : '⏸️'}
          </span>
          <span>{isPlaying ? 'Tocando' : 'Pausado'}</span>
        </div>
      </div>

      <div className="playlist-selector">
        <h3>📻 Playlists Disponíveis</h3>
        <div className="playlist-buttons">
          {Object.entries(playlists).map(([key, playlist]) => (
            <button
              key={key}
              className={`playlist-button ${activePlaylist === key ? 'active' : ''}`}
              onClick={() => {
                setActivePlaylist(key);
                setCurrentTrack(0);
                setCurrentTime(0);
              }}
            >
              <div className="playlist-name">{playlist.name}</div>
              <div className="playlist-desc">{playlist.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="now-playing">
        <h3>🎶 Tocando Agora</h3>
        <div className="track-info">
          <div className="track-artwork">
            <div className="artwork-placeholder">
              🎵
            </div>
          </div>
          <div className="track-details">
            <h4 className="track-title">{currentTrackData?.title}</h4>
            <p className="track-artist">{currentTrackData?.artist}</p>
            <div className="track-meta">
              <span className="track-genre">{currentTrackData?.genre}</span>
              <span className="track-mood">{currentTrackData?.mood}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="progress-container">
        <div className="progress-bar" onClick={handleSeek}>
          <div 
            className="progress-fill" 
            style={{ width: `${(currentTime / duration) * 100}%` }}
          ></div>
        </div>
        <div className="time-display">
          <span>{formatTime(currentTime)}</span>
          <span>{currentTrackData?.duration}</span>
        </div>
      </div>

      <div className="player-controls">
        <button 
          className="control-button shuffle"
          onClick={toggleShuffle}
          style={{ backgroundColor: shuffleMode ? '#0a246a' : '#c0c0c0' }}
        >
          🔀
        </button>
        
        <button className="control-button" onClick={handlePrevious}>
          ⏮️
        </button>
        
        <button className="play-pause-button" onClick={handlePlayPause}>
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        
        <button className="control-button" onClick={handleNext}>
          ⏭️
        </button>
        
        <button 
          className="control-button repeat"
          onClick={toggleRepeat}
          style={{ backgroundColor: repeatMode !== 'none' ? '#0a246a' : '#c0c0c0' }}
        >
          {getRepeatIcon()}
        </button>
      </div>

      <div className="volume-control">
        <span>🔊</span>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={handleVolumeChange}
          className="volume-slider"
        />
        <span>{volume}%</span>
      </div>

      <div className="playlist-toggle">
        <button 
          className="toggle-playlist-button"
          onClick={() => setShowPlaylist(!showPlaylist)}
        >
          {showPlaylist ? '📋 Ocultar Playlist' : '📋 Mostrar Playlist'}
        </button>
      </div>

      {showPlaylist && (
        <div className="playlist-view">
          <h4>📋 {currentPlaylist.name}</h4>
          <div className="track-list">
            {currentPlaylist.tracks.map((track, index) => (
              <div 
                key={track.id}
                className={`track-item ${index === currentTrack ? 'current' : ''}`}
                onClick={() => {
                  setCurrentTrack(index);
                  setCurrentTime(0);
                }}
              >
                <div className="track-number">
                  {index === currentTrack && isPlaying ? '🎵' : index + 1}
                </div>
                <div className="track-info-mini">
                  <div className="track-title-mini">{track.title}</div>
                  <div className="track-artist-mini">{track.artist}</div>
                </div>
                <div className="track-duration">{track.duration}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="player-footer">
        <div className="player-stats">
          <span>🎵 {currentPlaylist.tracks.length} músicas</span>
          <span>⏱️ {currentPlaylist.tracks.reduce((total, track) => {
            const [mins, secs] = track.duration.split(':').map(Number);
            return total + mins * 60 + secs;
          }, 0) / 60} min total</span>
        </div>
        <div className="player-info">
          <span>Hotel Music System v1.0</span>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayerWindow;
