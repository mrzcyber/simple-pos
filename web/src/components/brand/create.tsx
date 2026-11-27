"use client"

import {
Field,
FieldDescription,
FieldError,
FieldGroup,
FieldLabel,
FieldLegend,
FieldSet
} from "../ui/field"
import { useMutation} from "@tanstack/react-query"
import { useForm } from "@tanstack/react-form-nextjs"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { BrandInput, BrandSchema } from "@/lib/validation/brand"


export default function BrandForm(){

    const queryClient = useQueryClient();
    const router = useRouter();

    const mutation = useMutation({
        mutationFn:async (values:BrandInput)=>{

            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/brand`,{
                method: "POST",
                headers:{"Content-Type":"application/json"},
                body: JSON.stringify(values),
                credentials: "include"
            })

            if(!res.ok) throw new Error("failed to save brand")
            return res.json() 

        },
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["brand"] })
          router.push("/dashboard/brand")
          toast.success("brand success create")
        },
        onError: (error) => {
          toast.error(error.message)
        },

    })

    const form = useForm({
        defaultValues :{
            name: ""
        },
        validators:{ onSubmit: BrandSchema},
        onSubmit:async ({value})=>{
            await mutation.mutateAsync(value)
        }
    })


    return(
        <div>
            <form
            onSubmit={(e)=>{
                e.preventDefault()
                form.handleSubmit()
            }}
            className="w-full h-screen flex  justify-center"
            >
                <FieldSet className="w-full max-w-xl">
                <FieldLegend>Create Brand</FieldLegend>
                <FieldDescription>
                    Create Your New Excelent Brand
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
               
                    <Button type="submit">Create</Button>
                </FieldGroup>

                </FieldSet>
            </form>
        </div>
    )

}