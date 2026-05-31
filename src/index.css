* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body,
#root {
  min-height: 100%;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #111827;
  background: #f8fafc;
}

@keyframes signalPulse {
  0%,
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 rgba(59, 130, 246, 0);
  }

  50% {
    transform: scale(1.04);
    box-shadow: 0 18px 35px rgba(59, 130, 246, 0.22);
  }
}

@keyframes signalFlow {
  0% {
    transform: translate(0, -50%) scale(0.8);
    opacity: 0.35;
  }

  20% {
    opacity: 1;
  }

  100% {
    transform: translate(calc(4rem - 14px), -50%) scale(1);
    opacity: 0.15;
  }
}

.signal-node-active {
  animation: signalPulse 1.5s ease-in-out infinite;
}

.signal-orb {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #22d3ee 0%, #2563eb 60%, #7c3aed 100%);
  box-shadow: 0 0 18px rgba(37, 99, 235, 0.45);
  animation: signalFlow 1.25s linear infinite;
}
