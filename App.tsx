import React from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Workflows from '@/pages/workflows/Workflows';
import WorkflowEditor from '@/pages/workflows/WorkflowEditor';
import WorkflowPreview from '@/pages/workflows/WorkflowPreview';
import { Toaster } from '@/components/ui/toaster';

const VariantLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex">
      <aside className="w-56 border-r bg-white/80 p-4">
        <div className="font-bold mb-4">Workflow Only</div>
        <nav className="space-y-2">
          <Link className="block px-2 py-1 rounded hover:bg-gray-100" to="/workflows">
            Workflows
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
};

export default function App() {
  return (
    <>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/workflows" replace />} />
          <Route
            path="/workflows"
            element={
              <VariantLayout>
                <Workflows />
              </VariantLayout>
            }
          />
          <Route path="/workflows/:workflowId" element={<WorkflowEditor />} />
          <Route path="/workflows/:workflowId/preview" element={<WorkflowPreview />} />
          <Route path="*" element={<div style={{ padding: 24 }}>Not Found</div>} />
        </Routes>
      </HashRouter>
      <Toaster />
    </>
  );
}