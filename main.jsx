@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --navy: #1a2744;
  --gold: #c9921a;
  --dark: #0f1729;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: #0f1729;
  color: #f1f5f9;
  font-family: 'Inter', system-ui, sans-serif;
  min-height: 100vh;
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #0f1729;
}
::-webkit-scrollbar-thumb {
  background: #c9921a;
  border-radius: 3px;
}
