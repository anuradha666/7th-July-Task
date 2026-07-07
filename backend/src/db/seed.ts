import { Country, State } from 'country-state-city'
import { pool } from './pool.ts'

const departmentStatuses = [
  'Active',
  'Inactive',
  'Under Formation',
  'On Hold',
  'Closed',
]

async function seed() {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const { rows: existing } = await client.query('SELECT COUNT(*)::int AS count FROM countries')
    if (existing[0].count > 0) {
      console.log('Countries already seeded, skipping country/state seed.')
    } else {
      const countries = Country.getAllCountries()
      for (const country of countries) {
        const { rows } = await client.query(
          'INSERT INTO countries (iso2, name) VALUES ($1, $2) RETURNING id',
          [country.isoCode, country.name],
        )
        const countryId = rows[0].id

        const states = State.getStatesOfCountry(country.isoCode)
        for (const state of states) {
          await client.query(
            'INSERT INTO states (country_id, name, state_code) VALUES ($1, $2, $3)',
            [countryId, state.name, state.isoCode],
          )
        }
      }
      console.log(`Seeded ${countries.length} countries with their states.`)
    }

    for (const status of departmentStatuses) {
      await client.query(
        'INSERT INTO department_statuses (name) VALUES ($1) ON CONFLICT (name) DO NOTHING',
        [status],
      )
    }
    console.log('Seeded department statuses.')

    await client.query('COMMIT')
  } catch (err) {
    await client.query('ROLLBACK')
    throw err
  } finally {
    client.release()
    await pool.end()
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
