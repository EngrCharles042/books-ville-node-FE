
export const StatusCard = ({ message, statusTitle, statusStyle, statusColor }) => {

    return (
        <div className={`fixed ${statusStyle} top-4 left-[100vw] z-[2000] px-4 max-w-[calc(100vw-2rem)]`}>
            <div className="items-stretch bg-green-100 w-full max-w-md sm:min-w-[22rem] flex gap-3 p-4 rounded-lg shadow-md">
                <header className={`${statusColor} flex w-[5px] shrink-0 h-10 flex-col rounded-sm`} />
                <div className="items-stretch flex grow basis-[0%] flex-col min-w-0">
                    <div className="text-neutral-800 text-sm font-bold leading-5">
                        { statusTitle }
                    </div>

                    <div className="text-neutral-800 text-sm leading-5 break-words">
                        { message }
                    </div>
                </div>
            </div>
        </div>
    );
}
