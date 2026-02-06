'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import type { LedgerEntry } from '@/lib/types';


const formSchema = z.object({
  task: z.string().min(5, 'Please provide a more detailed task.').max(500),
});

export function TestEndpointForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LedgerEntry | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      task: 'Evaluate user signup from a high-risk country.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('/v1/decide', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }
      
      setResult(data);
      setIsDialogOpen(true);

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        toast({
            variant: "destructive",
            title: "API Error",
            description: errorMessage,
        });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="task"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Task Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Enter a task for the engine to decide on..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Make Decision
          </Button>
        </form>
      </Form>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Decision Result</DialogTitle>
            <DialogDescription>
              The engine has processed your request.
            </DialogDescription>
          </DialogHeader>
          {result && (
             <div className="mt-4 text-sm bg-muted/50 p-4 rounded-lg">
                <pre className="whitespace-pre-wrap break-all font-mono text-foreground">
                    {JSON.stringify(result, null, 2)}
                </pre>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
