export const aiProviders = [
  { id: 'chatgpt', name: 'ChatGPT', asset: 'openai' },
  { id: 'claude', name: 'Claude', asset: 'claude' },
  { id: 'gemini', name: 'Gemini', asset: 'gemini-color' },
  { id: 'grok', name: 'Grok', asset: 'grok' },
] as const;

export function AIProviderMarks({ className = '' }: { className?: string }) {
  return <div className={`connected-provider-marks ${className}`}>
    {aiProviders.map(provider => <span key={provider.id} className={`connected-provider-mark provider-${provider.id}`} role="img" aria-label={provider.name}>
      <img src={`${import.meta.env.BASE_URL}brands/${provider.asset}.svg`} width="25" height="25" alt=""/>
    </span>)}
  </div>;
}
