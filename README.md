# AI Prompt Plugin

Custom UI plugin for the `ai_prompt_activity` in Atlan Automation Engine.

## Features

- Base URL configuration
- API Key input (password field)
- Model selector dropdown (GPT-4, GPT-3.5 Turbo)
- Test Connection button
- Uses `@automation-engine/ui` design system for consistent styling

## Development

### Install Dependencies

```bash
npm install
```

### Build

```bash
npm run build
```

This creates `dist/ai-prompt-plugin.js`.

### Generate Integrity Hash

```bash
npm run generate-hash
```

This outputs the SHA-384 hash for SRI verification.

## Deployment

1. Build the plugin: `npm run build`
2. Generate the integrity hash: `npm run generate-hash`
3. Upload `dist/ai-prompt-plugin.js` to your CDN
4. Update the activity decorator with the URL and hash

## Plugin Structure

The plugin receives:
- `inputs`: Current input values
- `onChange`: Function to update input values
- `activityTemplate`: Activity metadata
- `api`: Access to design system components and utilities

## Design System Components Used

- `Card`, `CardContent`: Container components
- `Input`: Text and password inputs
- `Label`: Form labels
- `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`: Dropdown
- `Button`: Action button

