"use client";

interface AzureOpenAIConfigProps {
  azureApiKey: string;
  azureEndpoint: string;
  azureDeployment: string;
  azureApiVersion: string;
  onInputChange: (value: string | boolean, field: string) => void;
}

export default function AzureOpenAIConfig({
  azureApiKey,
  azureEndpoint,
  azureDeployment,
  azureApiVersion,
  onInputChange,
}: AzureOpenAIConfigProps) {
  return (
    <div className="space-y-6">
      {/* API Key Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Azure OpenAI API Key
        </label>
        <div className="relative">
          <input
            type="text"
            value={azureApiKey}
            onChange={(e) =>
              onInputChange(e.target.value, "azure_openai_api_key")
            }
            className="w-full px-4 py-2.5 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            placeholder="Enter your Azure OpenAI API key"
          />
        </div>
        <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
          <span className="block w-1 h-1 rounded-full bg-gray-400"></span>
          Your API key will be stored locally and never shared
        </p>
      </div>

      {/* Endpoint Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Azure OpenAI Endpoint
        </label>
        <div className="relative">
          <input
            type="text"
            value={azureEndpoint}
            onChange={(e) =>
              onInputChange(e.target.value, "azure_openai_endpoint")
            }
            className="w-full px-4 py-2.5 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            placeholder="https://your-resource.openai.azure.com"
          />
        </div>
        <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
          <span className="block w-1 h-1 rounded-full bg-gray-400"></span>
          Your Azure OpenAI resource endpoint URL
        </p>
      </div>

      {/* Deployment Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Deployment Name
        </label>
        <div className="relative">
          <input
            type="text"
            value={azureDeployment}
            onChange={(e) =>
              onInputChange(e.target.value, "azure_openai_deployment")
            }
            className="w-full px-4 py-2.5 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            placeholder="gpt-4o"
          />
        </div>
        <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
          <span className="block w-1 h-1 rounded-full bg-gray-400"></span>
          The name of your model deployment in Azure
        </p>
      </div>

      {/* API Version Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          API Version (optional)
        </label>
        <div className="relative">
          <input
            type="text"
            value={azureApiVersion}
            onChange={(e) =>
              onInputChange(e.target.value, "azure_openai_api_version")
            }
            className="w-full px-4 py-2.5 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            placeholder="2025-01-01-preview"
          />
        </div>
        <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
          <span className="block w-1 h-1 rounded-full bg-gray-400"></span>
          Defaults to 2025-01-01-preview if not specified
        </p>
      </div>
    </div>
  );
}
