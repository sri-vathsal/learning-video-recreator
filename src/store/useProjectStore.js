import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useProjectStore = create(
  persist(
    (set, get) => ({
      // Project identity
      projectId: null,
      projectName: null,
      sourceUrl: null,
      videoTitle: null,

      // Analysis (Phase 1)
      analysis: null,

      // Script (Phase 2)
      transcript: null,
      script: null,

      // Storyboard (Phase 3)
      storyboard: null,

      // Visuals (Phase 4)
      visuals: null,

      // Voice (Phase 5)
      voiceovers: {}, // sceneId -> audioUrl or audioBuffer

      // Edit (Phase 6)
      editState: null,

      // Export (Phase 7)
      exportJobId: null,
      exportStatus: null,
      exportUrl: null,

      // UI state
      currentStep: 'analyze',
      completedSteps: [],
      isLoading: false,
      error: null,

      // Actions
      setProject: (project) => set({ ...project }),

      setAnalysis: (analysis) => set({ analysis }),

      setTranscript: (transcript) => set({ transcript }),

      setScript: (script) => set({ script }),

      setStoryboard: (storyboard) => set({ storyboard }),

      setVisuals: (visuals) => set({ visuals }),

      setVoiceover: (sceneId, audioUrl) =>
        set((state) => ({
          voiceovers: { ...state.voiceovers, [sceneId]: audioUrl },
        })),

      setEditState: (editState) => set({ editState }),

      setExport: (jobId, status, url) =>
        set({ exportJobId: jobId, exportStatus: status, exportUrl: url }),

      setCurrentStep: (step) => set({ currentStep: step }),

      completeStep: (stepId) =>
        set((state) => ({
          completedSteps: state.completedSteps.includes(stepId)
            ? state.completedSteps
            : [...state.completedSteps, stepId],
        })),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      reset: () =>
        set({
          projectId: null,
          projectName: null,
          sourceUrl: null,
          videoTitle: null,
          analysis: null,
          transcript: null,
          script: null,
          storyboard: null,
          visuals: null,
          voiceovers: {},
          editState: null,
          exportJobId: null,
          exportStatus: null,
          exportUrl: null,
          currentStep: 'analyze',
          completedSteps: [],
          error: null,
        }),
    }),
    {
      name: 'learning-video-recreator-storage',
    }
  )
)
