export const formatPrice = (price: number): string => {
    return price.toLocaleString('ru-RU') + ' Р'
}

export const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours} ч ${mins} мин`
}

export const getConnectionText = (connectionAmount: number | null): string => {
    if (connectionAmount === null || connectionAmount === 0) return 'Без пересадок'
    if (connectionAmount === 1) return '1 пересадка'
    if (connectionAmount === 2) return '2 пересадки'
    return '3 пересадки'
}

