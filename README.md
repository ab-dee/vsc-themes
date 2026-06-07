# AB Material

AB Material theme for Visual Studio Code.

## Requirements

- Node.js >= 12
- VS Code

## Setup

### 1. Clone

```bash
git clone https://github.com/ab-dee/vs-themes.git
cd vs-themes
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install vsce (VS Code Extension CLI)

```bash
npm install -g @vscode/vsce
```

### 4. Build the extension

Since themes are dynamically generated and gitignored, they must be compiled locally first.

```bash
npm run build
vsce package        
```

### 5. Install the extension

**Option A — command line:**

```bash
code --install-extension ab-material-1.0.0.vsix
```

**Option B — VS Code UI:**

1. Open Extensions (`Cmd+Shift+X`)
2. Click the `...` menu at the top right of the Extensions panel
3. Select **Install from VSIX...**
4. Navigate to the repo folder and select `ab-material-1.0.0.vsix`

> Alternatively, run `npm run install:ext` to build, package, and install in one step (requires `code` in your PATH).

### 6. Select the theme

Fully quit and reopen VS Code, then `Cmd+Shift+P` → **Preferences: Color Theme** → choose an **AB Material** variant.

## Variants

- AB Material
- AB Material High Contrast
- AB Material Darker
- AB Material Darker High Contrast
- AB Material Palenight
- AB Material Palenight High Contrast
- AB Material Ocean
- AB Material Ocean High Contrast
- AB Material Deepforest
- AB Material Deepforest High Contrast
- AB Material Lighter
- AB Material Lighter High Contrast

## Uninstall

Remove the symlink or copied folder from `~/.vscode/extensions/` and restart VS Code.

```bash
rm -rf ~/.vscode/extensions/ab-dee.ab-material
```
