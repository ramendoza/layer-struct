export const useActiveModules = () => {
  const config = useRuntimeConfig()
  return config.public.modules || ['admin', 'console']
}