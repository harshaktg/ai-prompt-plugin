// Get React from global scope (provided by host app)
// React is declared in global.d.ts
const { useState } = React;

import type { PluginProps } from "./types";
import type { ChangeEvent } from "react";

export default function AIPromptPlugin({ inputs, onChange, api }: PluginProps) {
  // Destructure from @automation-engine/ui design system
  const {
    Input,
    Label,
    Button,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    Card,
    CardContent,
  } = api.components;
  const [testing, setTesting] = useState(false);

  const testConnection = async () => {
    setTesting(true);
    // Simulate API test
    setTimeout(() => setTesting(false), 2000);
  };

  return (
    <Card className="m-4">
      <CardContent className="space-y-4 pt-6">
        <div className="space-y-2">
          <Label htmlFor="base_url">Base URL</Label>
          <Input
            id="base_url"
            value={(inputs.base_url as string) || ""}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              onChange("base_url", e.target.value)
            }
            placeholder="https://api.openai.com/v1"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="api_key">API Key</Label>
          <Input
            id="api_key"
            type="password"
            value={(inputs.api_key as string) || ""}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              onChange("api_key", e.target.value)
            }
            placeholder="sk-..."
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="model">Model</Label>
          <Select
            value={(inputs.model_name as string) || "gpt-4"}
            onValueChange={(value: string) => onChange("model_name", value)}
          >
            <SelectTrigger id="model">
              <SelectValue placeholder="Select a model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gpt-4">GPT-4</SelectItem>
              <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={testConnection} disabled={testing} className="w-full">
          {testing ? "Testing..." : "Test Connection"}
        </Button>
      </CardContent>
    </Card>
  );
}
