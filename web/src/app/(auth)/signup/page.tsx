"use client"

import { useForm } from "@tanstack/react-form-nextjs"
import * as z from "zod"
import { signUp } from "../../../../lib/auth.client"
import { useRouter } from "next/navigation"
import {
Field,
FieldGroup,
FieldLabel,
FieldError,
FieldLegend,
FieldDescription,
FieldSet

} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"

const formSchema = z.object({
    name: z.string().min(1, 'name is required'),
    email: z.email("email tidak valid"),
    password: z.string().min(8, "password minimal 8 karakter")
})

export default function Register(){

    const route = useRouter()
    const [serverError,SetServerError] = useState <string|null> (null)

    const form = useForm({
        defaultValues: {name:"", email: "",password:""},
        validators : {onSubmit : formSchema},
        onSubmit: async ({value})=>{
          const {error} = await signUp.email({
                name: value.name,
                email: value.email,
                password: value.password,
                callbackURL:"/dashboard/product"
            })
            if(error){
                SetServerError(error.message ?? "something is wrong please try again")
                return
            }
            route.push("/dashboard/product")

        }
    })

    return(
       <form
       className="mx-auto w-full  h-screen flex items-center justify-center  "
       onSubmit={(e)=>{
        e.preventDefault()
        form.handleSubmit()
       }}   
       >


    <FieldSet className="w-full max-w-md ">
      {serverError && (
      <Alert variant="destructive">
      <AlertDescription>{serverError}</AlertDescription>
      </Alert>
    )}

    <FieldLegend>Sign Up your account</FieldLegend>
    <FieldDescription>
        Sign up and manage your dashboard now.
    </FieldDescription>
    
  <FieldGroup>

   <form.Field name="name">
  {(field) => {
    const isInvalid =
      field.state.meta.isTouched && !field.state.meta.isValid
    return (
      <Field data-invalid={isInvalid}>
        <FieldLabel htmlFor={field.name}>Name</FieldLabel>
        <Input
          id={field.name}
          name={field.name}
          type="text"
          value={field.state.value}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={isInvalid}
        />
        {isInvalid && <FieldError errors={field.state.meta.errors} />}
      </Field>
    )
  }}
</form.Field>

   <form.Field name="email">
  {(field) => {
    const isInvalid =
      field.state.meta.isTouched && !field.state.meta.isValid
    return (
      <Field data-invalid={isInvalid}>
        <FieldLabel htmlFor={field.name}>Email</FieldLabel>
        <Input
          id={field.name}
          name={field.name}
          type="text"
          value={field.state.value}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={isInvalid}
        />
        {isInvalid && <FieldError errors={field.state.meta.errors} />}
      </Field>
    )
  }}
</form.Field>

        <form.Field name="password">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="text"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        
        
        </form.Field>    

        <Button type="submit">Login</Button>
      </FieldGroup>
      </FieldSet>


       </form>

    )

}