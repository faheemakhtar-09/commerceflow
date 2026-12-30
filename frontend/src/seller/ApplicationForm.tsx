import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormHelperText from '@mui/material/FormHelperText'
import Typography from '@mui/material/Typography'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { useForm } from 'react-hook-form'
import type { User } from '../api/auth'
import {
  sendApplication,
  type Vendor,
  type VendorApplication,
} from '../api/vendors'
import { PhoneField } from '../auth/PhoneField'
import { FormField } from '../components/FormField'
import { SelectField } from '../components/SelectField'
import { zodForm } from '../components/zod-form'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'
import { ApplicationDetails } from './ApplicationDetails'
import { BusinessTypeField } from './BusinessTypeField'
import { cardStyles } from './styles'
import { applicationSchema, STEPS, type ApplicationForm as Form } from './schema'
import { STATES } from './states'
import { StepsPanel } from './StepsPanel'
import { vendorKey } from './use-vendor'

const LAST_STEP = STEPS.length - 1

const getDefaults = (user: User, vendor: Vendor | null): Form => ({
  shopName: vendor?.shopName ?? '',
  ownerName: vendor?.ownerName ?? user.name ?? '',
  businessType: vendor?.businessType ?? '',
  description: vendor?.description ?? '',
  phone: vendor?.phone ?? user.phone?.replace('+91', '') ?? '',
  email: vendor?.email ?? user.email ?? '',
  address: vendor?.address ?? '',
  city: vendor?.city ?? '',
  state: vendor?.state ?? '',
  pin: vendor?.pin ?? '',
  gstNumber: vendor?.gstNumber ?? '',
  panNumber: vendor?.panNumber ?? '',
  acceptTerms: false,
})

interface ApplicationFormProps {
  user: User
  /** The rejected application, to correct it. */
  vendor: Vendor | null
}

export const ApplicationForm = ({ user, vendor }: ApplicationFormProps) => {
  const { t, language } = useLanguage()
  const queryClient = useQueryClient()
  const [step, setStep] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const shownStep = useRef(step)

  const { register, handleSubmit, trigger, getValues, formState } =
    useForm<Form>({
      resolver: zodForm(applicationSchema),
      defaultValues: getDefaults(user, vendor),
    })
  const { errors } = formState

  const send = useMutation({
    mutationFn: (values: Form) =>
      sendApplication(user.id, values as VendorApplication),
    meta: { success: 'applicationSent' },
    // The page then shows the status instead of the form.
    onSuccess: (saved) =>
      queryClient.setQueryData(vendorKey(user.id), saved),
  })

  // Each step starts at its title, also for screen readers.
  useEffect(() => {
    if (shownStep.current === step) return
    shownStep.current = step
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [step])

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (step === LAST_STEP) {
      await handleSubmit((values) => send.mutate(values))()
    } else if (await trigger(STEPS[step].fields, { shouldFocus: true })) {
      setStep(step + 1)
    }
  }

  const choose = { value: '', label: t('choose') }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { md: '260px minmax(0, 1fr)' },
        gap: { xs: 2.5, md: 7 },
      }}
    >
      <StepsPanel title={vendor ? 'sellerFix' : 'applyTitle'} current={step} />
      <Box component="form" noValidate onSubmit={submit} sx={cardStyles}>
        <Typography
          ref={heading}
          tabIndex={-1}
          variant="h2"
          sx={{ mb: 3, outline: 'none' }}
        >
          {t(STEPS[step].title)}
        </Typography>

        {step === 0 && (
          <>
            <Box sx={twoColumns}>
              <FormField
                {...register('shopName')}
                label="shopName"
                hint="shopNameHint"
                error={errors.shopName}
                autoComplete="organization"
              />
              <FormField
                {...register('ownerName')}
                label="ownerName"
                error={errors.ownerName}
                autoComplete="name"
              />
            </Box>
            <BusinessTypeField
              field={register('businessType')}
              error={errors.businessType}
            />
            <FormField
              {...register('description')}
              label="shopDescription"
              hint="shopDescriptionHint"
              error={errors.description}
              multiline
              minRows={3}
            />
          </>
        )}

        {step === 1 && (
          <>
            <Box sx={twoColumns}>
              <PhoneField {...register('phone')} error={errors.phone} />
              <FormField
                {...register('email')}
                label="email"
                error={errors.email}
                type="email"
                autoComplete="email"
              />
            </Box>
            <FormField
              {...register('address')}
              label="pickupAddress"
              hint="pickupAddressHint"
              error={errors.address}
              autoComplete="street-address"
            />
            <Box sx={twoColumns}>
              <FormField
                {...register('city')}
                label="city"
                error={errors.city}
                autoComplete="address-level2"
              />
              <FormField
                {...register('pin')}
                label="pin"
                error={errors.pin}
                inputMode="numeric"
                autoComplete="postal-code"
              />
            </Box>
            <SelectField
              {...register('state')}
              label="state"
              error={errors.state}
              options={[
                choose,
                ...Object.entries(STATES).map(([value, hindi]) => ({
                  value,
                  label: language === 'hi' ? hindi : value,
                })),
              ]}
            />
          </>
        )}

        {step === LAST_STEP && (
          <>
            <Typography sx={{ mb: 2.5, color: 'text.secondary' }}>
              {t('taxPrivate')}
            </Typography>
            <Box sx={twoColumns}>
              <FormField
                {...register('gstNumber')}
                label="gstNumber"
                hint="gstHint"
                error={errors.gstNumber}
                autoComplete="off"
                placeholder="29ABCDE1234F1Z5"
                sx={upperCase}
              />
              <FormField
                {...register('panNumber')}
                label="panNumber"
                hint="panHint"
                error={errors.panNumber}
                autoComplete="off"
                placeholder="ABCDE1234F"
                sx={upperCase}
              />
            </Box>
            <Typography variant="h2" component="h3" sx={{ mt: 2, mb: 2, fontSize: '1.125rem' }}>
              {t('checkAnswers')}
            </Typography>
            <ApplicationDetails
              application={getValues() as VendorApplication}
              steps={LAST_STEP}
              onChange={setStep}
            />
            <FormControlLabel
              control={
                <Checkbox
                  {...register('acceptTerms')}
                  defaultChecked={getValues('acceptTerms')}
                />
              }
              label={t('acceptTerms')}
              sx={{ mt: 1 }}
            />
            {errors.acceptTerms && (
              <FormHelperText error role="alert" sx={{ fontSize: '0.9rem' }}>
                {t(errors.acceptTerms.message as MessageKey)}
              </FormHelperText>
            )}
          </>
        )}

        <Box sx={{ display: 'flex', gap: 1.5, mt: 3 }}>
          {step > 0 && (
            <Button
              size="large"
              sx={{ color: 'text.primary' }}
              onClick={() => setStep(step - 1)}
            >
              {t('back')}
            </Button>
          )}
          <Button
            type="submit"
            variant="contained"
            size="large"
            loading={send.isPending}
            sx={{
              ml: 'auto',
              flex: { xs: 1, sm: 'none' },
              minWidth: { sm: 140 },
            }}
          >
            {t(step === LAST_STEP ? 'sendApplication' : 'next')}
          </Button>
        </Box>
      </Box>
    </Box>
  )
}

const twoColumns = {
  display: 'grid',
  gridTemplateColumns: { sm: '1fr 1fr' },
  columnGap: 2.5,
}

const upperCase = { '& input': { textTransform: 'uppercase' } }
