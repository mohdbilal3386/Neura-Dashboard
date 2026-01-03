
interface Props {
    message?: string
}

const ErrorState = ({ message = 'Something went wrong' }: Props) => {
    return (
        <div className="flex flex-col justify-center items-center py-10 text-center text-red-600">
            <p className="font-semibold">{message}</p>
        </div>
    )
}

export default ErrorState
