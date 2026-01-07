// Mirror types from the main app
export interface InputRecord {
  [key: string]: string | number | boolean | object | null | undefined;
}

export type InputValueType = string | number | boolean | object | null | undefined;

export interface PluginAPI {
  components: any; // In real usage, provided by automation engine
  hooks: {
    useForm: any;
  };
}

export interface PluginProps {
  inputs: InputRecord;
  onChange: (name: string, value: InputValueType) => void;
  activityTemplate: any;
  api: PluginAPI;
}

