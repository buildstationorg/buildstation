"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// import wagmi
import { WagmiProvider } from "wagmi";
import { http, createConfig } from "wagmi";
import { arbitrum, scroll } from "wagmi/chains";

export const config = createConfig({
  chains: [arbitrum, scroll],
  transports: {
    [arbitrum.id]: http(),
    [scroll.id]: http(),
  },
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
