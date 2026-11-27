"use client"

import { EditProductInput, EditProductSchema } from "@/lib/validation/product"
import {
Field,
FieldDescription,
FieldError,
FieldGroup,
FieldLabel,
FieldLegend,
FieldSet
} from "../ui/field"
import { useMutation, useQuery } from "@tanstack/react-query"
import { useForm } from "@tanstack/react-form-nextjs"
import { Input } from "../ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Brand, Category, Product } from "@/lib/types"
import { Textarea } from "../ui/textarea"
import { Button } from "../ui/button"
import { useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"




export default function EditForm({id}:{id:string}){

    const queryClient = useQueryClient();
    const router = useRouter();



        const {data:product} = useQuery <Product> ({
            queryKey:["product",id],
            queryFn:async ()=>{
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product/${id}`,{
                method:"GET",
                credentials: "include"
            })
            if (!res.ok) throw new Error("Product not found")
            return (await res.json()).data
            }
        })


    const mutation = useMutation({
        mutationFn:async (values:EditProductInput)=>{
            const formData = new FormData()
            formData.append("name",values.name)
            formData.append("price",String(values.price))
            formData.append("description",values.description)
            formData.append("brandId",String(values.brandId))
            formData.append("categoryId",String(values.categoryId))
            if(values.image)formData.append("image",values.image)
            
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product/${product?.id}`,{
                method: "PUT",
                body: formData,
                credentials: "include"
            })

            if(!res.ok) throw new Error("failed to update product")
            return res.json() 

        },
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["product"] })
          router.push("/dashboard/product")
          toast.success("product success update")
        },
        onError: (error) => {
          toast.error(error.message)
        },

    })

    const defaultValues : EditProductInput ={
            name: product?.name ?? "",
            price:product?.price ?? 0,
            description:product?.description ?? "",
            brandId:product?.brand.id ?? 0,
            categoryId:product?.category.id ?? 0,
    } 

    const form = useForm({
        defaultValues, 
        validators:{ onSubmit: EditProductSchema},
        onSubmit:async ({value})=>{
            await mutation.mutateAsync(value)
        }
    })

    const { data: category = [] } = useQuery<Category[]>({
      queryKey: ["category"],
      queryFn: async () => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`,{
            method:"GET",
            credentials: "include"
        })
        if (!res.ok) throw new Error("failed to load category")
       const result = await res.json()
        return result.data
      },
    })
    const { data: brand = [] } = useQuery<Brand[]>({
      queryKey: ["brand"],
      queryFn: async () => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/brand`,{
            method:"GET",
            credentials: "include"
        })
        if (!res.ok) throw new Error("failed to load brand")
          const result = await res.json()
        return result.data
      },
    })


    return(
        <div>
            <form
            onSubmit={(e)=>{
                e.preventDefault()
                form.handleSubmit()
            }}
            className="w-full h-screen flex items-center justify-center"
            >
                <FieldSet className="w-full max-w-xl">
                <FieldLegend>Create Product</FieldLegend>
                <FieldDescription>
                    Create Your New Excelent Product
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
                    <form.Field name="price">
                      {(field) => {
                        const isInvalid =
                          field.state.meta.isTouched && !field.state.meta.isValid
                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Price</FieldLabel>
                            <Input
                              id={field.name}
                              name={field.name}
                              type="number"
                              value={field.state.value}
                              onBlur={field.handleBlur}
                              onChange={(e) => field.handleChange(Number(e.target.value))}
                              aria-invalid={isInvalid}
                            />
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                          </Field>
                        )
                      }}
                    </form.Field>
                    <form.Field name="categoryId">
                      {(field) => {
                        const isInvalid =
                          field.state.meta.isTouched && !field.state.meta.isValid
                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Kategori</FieldLabel>
                              <Select
                                items={category.map((c) => ({ value: String(c.id), label: c.name }))}
                                value={field.state.value ? String(field.state.value) : null}
                                onValueChange={(v) => field.handleChange(Number(v))}
                              >
                                <SelectTrigger id={field.name} aria-invalid={isInvalid}>
                                  <SelectValue placeholder="Select Category" />
                                </SelectTrigger>
                                <SelectContent>
                                  {category.map((c) => (
                                    <SelectItem key={c.id} value={String(c.id)}>
                                      {c.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                          </Field>
                        )
                      }}
                    </form.Field>                      
                    <form.Field name="brandId">
                      {(field) => {
                        const isInvalid =
                          field.state.meta.isTouched && !field.state.meta.isValid
                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Kategori</FieldLabel>
                              <Select
                                items={brand.map((b) => ({ value: String(b.id), label: b.name }))}
                                value={field.state.value ? String(field.state.value) : null}
                                onValueChange={(v) => field.handleChange(Number(v))}
                              >
                                <SelectTrigger id={field.name} aria-invalid={isInvalid}>
                                  <SelectValue placeholder="Select Brand" />
                                </SelectTrigger>
                                <SelectContent>
                                  {brand.map((b) => (
                                    <SelectItem key={b.id} value={String(b.id)}>
                                      {b.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                          </Field>
                        )
                      }}
                    </form.Field> 
                    <form.Field name="description">
                      {(field) => {
                        const isInvalid =
                          field.state.meta.isTouched && !field.state.meta.isValid
                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                            <Textarea
                              id={field.name}
                              name={field.name}
                              value={field.state.value}
                              onBlur={field.handleBlur}
                              onChange={(e) => field.handleChange(e.target.value)}
                              aria-invalid={isInvalid}
                              placeholder="Write product description"
                              rows={4}
                            />
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                          </Field>
                        )
                      }}
                    </form.Field>
                    <form.Field name="image">
                      {(field) => {
                        const isInvalid =
                          field.state.meta.isTouched && !field.state.meta.isValid
                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Image</FieldLabel>
                            <Input
                              id={field.name}
                              name={field.name}
                              type="file"
                              accept="image/*"
                              onBlur={field.handleBlur}
                              onChange={(e) => {
                                const file = e.target.files?.[0]
                                if (file) field.handleChange(file)
                              }}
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