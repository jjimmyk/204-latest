import { IncidentResources } from './components/IncidentResources';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <div className="size-full flex items-center justify-center p-8">
      <div className="w-full h-full">
        <IncidentResources />
      </div>
      <Toaster position="bottom-right" />
    </div>
  );
}