import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import emailjs from 'emailjs-com';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { profile } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { Section } from '@/components/home/Section';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Add your name (at least 2 characters).' }),
  email: z.string().email({ message: 'That email doesn’t look right. Check for typos.' }),
  subject: z.string().min(5, { message: 'Give the subject at least 5 characters.' }),
  message: z.string().min(10, { message: 'Say a little more: at least 10 characters.' }),
});

type FormValues = z.infer<typeof formSchema>;

const fields: { name: keyof FormValues; label: string; placeholder: string; type?: string }[] = [
  { name: 'name', label: 'Your name', placeholder: 'Ada Lovelace' },
  { name: 'email', label: 'Email', placeholder: 'you@domain.dev', type: 'email' },
  { name: 'subject', label: 'Subject', placeholder: 'Let’s build a RAG pipeline' },
];

const inputCls =
  'w-full rounded-md border border-ink/20 bg-white px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink-soft/80 transition-colors focus:border-blue focus:outline-none';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', subject: '', message: '' },
  });

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      await emailjs.send(
        'service_lm5nh8s',
        'template_x620kes',
        {
          from_name: values.name,
          from_email: values.email,
          subject: values.subject,
          message: values.message,
        },
        'kauws2DH9dLWoxt6b',
      );
      toast({ title: 'Message sent', description: 'Thanks! I’ll get back to you soon.' });
      reset();
    } catch (error) {
      console.error('Error sending email:', error);
      toast({
        variant: 'destructive',
        title: 'Message didn’t send',
        description: `Try again in a minute, or email me directly at ${profile.email}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact" label="contact">
      <p className="max-w-[58ch] leading-relaxed text-ink">
        Working on something with LLMs, agents or RAG? Need a hackathon teammate, or a workshop for your community?
        Email{' '}
        <a href={`mailto:${profile.email}`} className="font-medium text-blue underline underline-offset-4">
          {profile.email}
        </a>{' '}
        or send a note here.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((f) => (
            <label key={f.name} className={cn('block', f.name === 'subject' && 'sm:col-span-2')}>
              <span className="mb-1 block text-sm font-medium">{f.label}</span>
              <input
                type={f.type ?? 'text'}
                placeholder={f.placeholder}
                aria-invalid={!!errors[f.name]}
                className={cn(inputCls, errors[f.name] && 'border-destructive')}
                {...register(f.name)}
              />
              {errors[f.name] && (
                <span role="alert" className="mt-1.5 block text-sm text-destructive">
                  {errors[f.name]?.message}
                </span>
              )}
            </label>
          ))}
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-sm font-medium">Message</span>
            <textarea
              rows={4}
              placeholder="What are you building?"
              aria-invalid={!!errors.message}
              className={cn(inputCls, 'resize-y', errors.message && 'border-destructive')}
              {...register('message')}
            />
            {errors.message && (
              <span role="alert" className="mt-1.5 block text-sm text-destructive">
                {errors.message.message}
              </span>
            )}
          </label>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-blue px-5 text-sm font-semibold text-white active:translate-y-px transition-colors duration-200 hover:bg-blue-deep disabled:cursor-wait disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            'Send message'
          )}
        </button>
      </form>
    </Section>
  );
};

export default Contact;
