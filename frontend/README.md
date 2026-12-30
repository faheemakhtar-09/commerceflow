# CommerceFlow frontend

React, TypeScript, Vite and MUI. Setup steps are in the [main README](../README.md).

| Folder in `src` | Contents |
| --- | --- |
| `admin` | Parts shared by the admin pages |
| `api` | Calls to the API Gateway |
| `auth` | Login state and the parts of the login forms |
| `catalog` | Loads the categories for the menus |
| `components` | Parts used by pages and layouts |
| `i18n` | English and Hindi text |
| `layouts` | Header and footer around the pages |
| `menu` | Loads the header and footer links |
| `pages` | One component per page |
| `routes` | Page addresses |
| `toast` | Pop-up messages. Failed actions show one by themselves |
| `theme` | Turns the active theme from the API into an MUI theme |

The API address is set in `.env`. To change it on your machine, create `.env.local`.
