import { useForm } from "react-hook-form";
import FormAutocomplete from "../../shared/FormAutocomplete";

const arr = [
  { key: 1, value: "test" },
  { key: 2, value: "demo" },
];

type FormValues = {
  movie: { key: number; value: string } | null;
};

function SignUp() {
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      movie: null,
    },
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <FormAutocomplete<FormValues>
        name="movie"
        control={control}
        label="Movie"
        options={arr}
        rules={{ required: "Movie is required" }}
      />
    </form>
  );
}
