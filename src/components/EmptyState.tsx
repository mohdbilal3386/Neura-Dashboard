
interface Props {
    message?: string
}

const EmptyState = ({ message = 'No data found' }: Props) => {
    return (
        <div className="flex flex-col justify-center items-center py-10 text-center text-gray-500">
            <p className="font-medium">{message}</p>
        </div>
    )
}

export default EmptyState
