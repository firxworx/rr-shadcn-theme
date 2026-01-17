import { data } from 'react-router'
import { THEME_INPUT_NAME, zThemeMode } from '@/theme/theme.schema'

import { getThemeSetCookieValue } from '@/theme/theme.server'
import type { Route } from './+types/api_.theme'

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData()
  const themeMode = zThemeMode.parse(formData.get(THEME_INPUT_NAME))

  return data(null, {
    headers: { 'Set-Cookie': await getThemeSetCookieValue(themeMode) },
  })
}
