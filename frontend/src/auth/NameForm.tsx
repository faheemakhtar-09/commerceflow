import Button from '@mui/material/Button'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { updateName } from '../api/auth'
import { useLanguage } from '../i18n/language-context'
import { AuthForm } from './AuthForm'
import { FormField } from '../components/FormField'
import { nameSchema } from './schemas'
import { zodForm } from '../components/zod-form'
import { useAuthActions } from './use-auth'

/** Asks someone who signed up by phone for their name. */
export const NameForm = ({ onSkip }: { onSkip: () => void }) => {
  const { t } = useLanguage()
  const { setUser } = useAuthActions()
  const { register, handleSubmit, formState } = useForm({
    resolver: zodForm(nameSchema),
    defaultValues: { name: '' },
  })
  const save = useMutation({ mutationFn: updateName, onSuccess: setUser })

  return (
    <AuthForm
      title="nameTitle"
      submitLabel="save"
      loading={save.isPending}
      error={save.error}
      onSubmit={handleSubmit(({ name }) => save.mutate(name))}
      footer={
        <Button fullWidth onClick={onSkip} sx={{ color: 'text.primary' }}>
          {t('skip')}
        </Button>
      }
    >
      <FormField
        {...register('name')}
        label="name"
        error={formState.errors.name}
        autoFocus
        autoComplete="name"
      />
    </AuthForm>
  )
}
