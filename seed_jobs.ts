import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { generateSeedJobs } from './seed_data';

dotenv.config();

function cleanUrl(url: string): string {
  if (!url) return '';
  let cleaned = url.trim();
  while (cleaned.endsWith('/')) {
    cleaned = cleaned.slice(0, -1);
  }
  if (cleaned.endsWith('/rest/v1')) {
    cleaned = cleaned.slice(0, -8);
  }
  while (cleaned.endsWith('/')) {
    cleaned = cleaned.slice(0, -1);
  }
  return cleaned;
}

const rawSupabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!rawSupabaseUrl || !supabaseAnonKey) {
  console.error("Missing Supabase credentials in environment variables.");
  process.exit(1);
}

const supabaseUrl = cleanUrl(rawSupabaseUrl);
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function runSeed() {
  console.log("Generating 50 realistic Thailand job records from seed_data...");
  const jobsToInsert = generateSeedJobs();

  console.log(`Prepared ${jobsToInsert.length} job records. Starting insertion into Supabase table 'jobs'...`);

  let successCount = 0;
  let failureCount = 0;

  for (const job of jobsToInsert) {
    try {
      const payload: any = {
        id: job.id,
        employer_id: job.employerId,
        employer_name: job.employerName,
        title: job.title,
        salary: job.salary,
        address: job.address,
        location: job.location,
        lat: job.lat,
        lng: job.lng,
        required_docs: JSON.stringify(job.requiredDocs),
        application_fee: job.applicationFee,
        phone_contact: job.phoneContact,
        line_id_contact: job.lineIdContact,
        status: job.status,
        description: job.description,
        vacancies: job.vacancies,
        source: job.source,
        source_url: job.sourceUrl,
        category: job.category,
        logo_url: job.logoUrl
      };

      const { error } = await supabase.from('jobs').upsert([payload]);
      
      if (error) {
        if (error.code === '42703' || error.message.includes('column') || error.message.includes('does not exist')) {
          const metaBlock = `\n\n[Metadata: ${JSON.stringify({
            source: job.source,
            sourceUrl: job.sourceUrl,
            category: job.category,
            logoUrl: job.logoUrl
          })}]`;

          const fallbackPayload = {
            id: job.id,
            employer_id: job.employerId,
            employer_name: job.employerName,
            title: job.title,
            salary: job.salary,
            address: job.address,
            location: job.location,
            lat: job.lat,
            lng: job.lng,
            required_docs: JSON.stringify(job.requiredDocs),
            application_fee: job.applicationFee,
            phone_contact: job.phoneContact,
            line_id_contact: job.lineIdContact,
            status: job.status,
            description: job.description + metaBlock,
            vacancies: job.vacancies
          };

          const { error: fbError } = await supabase.from('jobs').upsert([fallbackPayload]);
          if (fbError) throw fbError;
        } else {
          throw error;
        }
      }

      successCount++;
    } catch (err: any) {
      console.error(`Failed to insert job: "${job.title}". Error:`, err.message || err);
      failureCount++;
    }
  }

  console.log("\n===============================================");
  console.log("SEEDING SUMMARY:");
  console.log(`Successfully inserted/updated: ${successCount} jobs.`);
  console.log(`Failed insertions: ${failureCount} jobs.`);
  console.log("===============================================");

  process.exit(failureCount > 0 ? 1 : 0);
}

runSeed();
