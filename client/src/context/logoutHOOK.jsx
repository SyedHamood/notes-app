import {useUserContext} from './useUserContext'

export const LogoutHook = ()=>{
    const { dispatch } = useUserContext();

    const logout = ()=>{
        localStorage.removeItem('User')

        dispatch({type:'LOGOUT'})
    }
    return {logout}
}