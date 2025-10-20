"use client";

import { trpc } from '@/lib/trpc-client';

export function TRPCTest() {
  const testQuery = trpc.test.test.useQuery();
  const helloQuery = trpc.test.hello.useQuery();
  
  return (
    <div className="p-4 border rounded-lg space-y-2">
      <h3 className="font-bold">tRPC Test</h3>
      
      <div className="space-y-1">
        <div className="font-medium">Test Query:</div>
        <div>Status: {testQuery.isLoading ? 'Loading...' : testQuery.isError ? 'Error' : 'Success'}</div>
        <div>Data: {JSON.stringify(testQuery.data)}</div>
        {testQuery.error && <div className="text-red-500">Error: {JSON.stringify(testQuery.error)}</div>}
      </div>
      
      <div className="space-y-1">
        <div className="font-medium">Hello Query:</div>
        <div>Status: {helloQuery.isLoading ? 'Loading...' : helloQuery.isError ? 'Error' : 'Success'}</div>
        <div>Data: {JSON.stringify(helloQuery.data)}</div>
        {helloQuery.error && <div className="text-red-500">Error: {JSON.stringify(helloQuery.error)}</div>}
      </div>
    </div>
  );
}
