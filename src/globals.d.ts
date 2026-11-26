interface VwoTestState {
  accountId: number | null;
  mode: 'early' | 'late';
  errors: string[];
}

interface VwoLibrary {
  _?: { mO?: (callback: MutationCallback) => MutationObserver };
}

interface Window {
  __vwoTest: VwoTestState;
  __loadVwo: (writeSync: boolean) => void;
  __zone_symbol__MutationObserver?: typeof MutationObserver;
  Wingify?: VwoLibrary;
}
