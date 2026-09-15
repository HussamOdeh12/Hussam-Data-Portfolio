import type {Metadata} from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Hussam Odeh | Data Analyst & Data Management Consultant',
  description: 'Professional portfolio of Hussam Odeh, Data Analyst and BI & Automation Specialist based in Abu Dhabi, UAE. Experienced in municipal data analysis, Power BI, SQL Server, and Python data pipelines.',
  keywords: [
    'Hussam Odeh',
    'Data Analyst',
    'Data Management Consultant',
    'BI Specialist',
    'Power BI',
    'SQL Server',
    'Python Automation',
    'Abu Dhabi',
    'UAE',
    'ADM DataFlow'
  ],
  authors: [{name: 'Hussam Odeh'}],
  openGraph: {
    title: 'Hussam Odeh | Data Analyst & Data Management Consultant',
    description: 'Data Analyst & BI Automation Specialist in Abu Dhabi, UAE. Experienced in SQL Server, Power BI, and Python automation pipelines.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hussam Odeh | Data Analyst & Data Management Consultant',
    description: 'Data Analyst & BI Automation Specialist in Abu Dhabi, UAE.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-slate-50 text-slate-900 dark:bg-[#070b14] dark:text-slate-100 antialiased selection:bg-cyan-500/20 selection:text-cyan-800 dark:selection:text-cyan-200 min-h-screen transition-colors duration-200">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

