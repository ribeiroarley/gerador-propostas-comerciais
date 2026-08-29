import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Proposal } from "./proposal";
import { nanoid } from "nanoid";

interface ProposalsState {
  proposals: Record<string, Proposal>;
  create: (p: Omit<Proposal, "id" | "createdAt" | "updatedAt">) => string;
  update: (id: string, patch: Partial<Proposal>) => void;
  remove: (id: string) => void;
}

export const useProposals = create<ProposalsState>()(
  persist(
    (set) => ({
      proposals: {},
      create: (p) => {
        const id = nanoid();
        const now = new Date().toISOString();
        const newProposal: Proposal = {
          ...p,
          id,
          createdAt: now,
          updatedAt: now,
        };
        
        set((state) => ({
          proposals: {
            ...state.proposals,
            [id]: newProposal,
          },
        }));
        
        return id;
      },
      update: (id, patch) => {
        set((state) => {
          const existing = state.proposals[id];
          if (!existing) return state;
          
          return {
            proposals: {
              ...state.proposals,
              [id]: {
                ...existing,
                ...patch,
                updatedAt: new Date().toISOString(),
              },
            },
          };
        });
      },
      remove: (id) => {
        set((state) => {
          const newProposals = { ...state.proposals };
          delete newProposals[id];
          return { proposals: newProposals };
        });
      },
    }),
    {
      name: "proposals-v1",
    }
  )
);
